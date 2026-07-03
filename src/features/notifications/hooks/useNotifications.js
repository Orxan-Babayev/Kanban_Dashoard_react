import {
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { supabase } from "../../../shared";
import { useEffect } from "react";

export function useNotifications() {
  const queryClient = useQueryClient();

  // const [userId, setUserId] = useState(null);
  const ITEMS_PER_PAGE = 10;

  // Cari istifadəçinin ID-sini bir dəfə təməl state-ə çıxarırıq
  // useEffect(() => {
  //   async function fetchUser() {
  //     const {
  //       data: { user },
  //     } = await supabase.auth.getUser();
  //     if (user) setUserId(user.id);
  //   }
  //   fetchUser();
  // }, []);

  // 🔥 UPDATE: useState + useEffect əvəzinə təmiz TanStack Query caching
  const { data: user } = useQuery({
    queryKey: ["auth", "user"],
    queryFn: async () => {
      const {
        data: { user },
        error,
      } = await supabase.auth.getUser();
      if (error) throw error;
      return user;
    },
    staleTime: Infinity, // İstifadəçi məlumatı havada dəyişmir, keşi qoru
  });

  const userId = user?.id;

  // 1. OXUNMAMIŞ BİLDİRİŞLƏR
  const { data: unreadNotifications = [], isLoading } = useQuery({
    queryKey: ["notifications", "unread"],
    // Yalnız userId bəlli olandan sonra bu sorğu icra olunsun (enabled)
    enabled: !!userId,
    staleTime: Infinity, // Realtime idarə etdiyi üçün köhnəlməni Infinity et
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("notifications")
        .select("*")
        .eq("is_read", false)
        .eq("user_id", userId)
        .order("created_at", { ascending: false });

      if (error) throw new Error(error.message);
      return data;
    },
  });

  // 2. ARXİV BİLDİRİŞLƏR
  // const {
  //   data: archivedNotifications = [],
  //   isLoading: archivedNotificationsLoading,
  // } = useQuery({
  //   queryKey: ["notifications", "archived"],
  //   enabled: !!userId,
  //   queryFn: async () => {
  //     const { data, error } = await supabase
  //       .from("notifications")
  //       .select("*")
  //       .eq("is_read", true)
  //       .eq("user_id", userId)
  //       .order("created_at", { ascending: false })
  //       .limit(20);

  //     if (error) throw new Error(error.message);
  //     return data;
  //   },
  // });

  const {
    data: archivedData,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading: archivedNotificationsLoading,
  } = useInfiniteQuery({
    queryKey: ["notifications", "archived"],
    enabled: !!userId,
    initialPageParam: 0,
    queryFn: async ({ pageParam = 0 }) => {
      const from = pageParam;
      const to = from + ITEMS_PER_PAGE - 1;

      const { data, error } = await supabase
        .from("notifications")
        .select("*")
        .eq("is_read", true)
        .eq("user_id", userId)
        .order("created_at", { ascending: false })
        .range(from, to);

      if (error) throw new Error(error.message);
      return data;
    },
    getNextPageParam: (lastPage, allPages) => {
      // if (lastPage.length < ITEMS_PER_PAGE) return undefined;
      // // console.log(allPages.length, lastPage);
      // return allPages.length * ITEMS_PER_PAGE;
      return lastPage.length === ITEMS_PER_PAGE
        ? allPages.length * ITEMS_PER_PAGE
        : undefined;
    },
  });
  console.log(archivedData);

  const archivedNotifications = archivedData ? archivedData.pages.flat() : [];

  // 3. REALTIME KANALI (DÜZƏLDİLMİŞ SİNTAKSİS VƏ FİLTR)
  useEffect(() => {
    if (!userId) return;

    const channel = supabase
      .channel(`realtime-notifications-${userId}`)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "notifications",
          filter: `user_id=eq.${userId}`, // Mütləq filtr qoyuruq ki, ancaq bizim bildirişləri dinləsin
        },
        (payload) => {
          // TanStack Query v5 obyekt sintaksisi ilə cache-i yeniləyirik
          queryClient.invalidateQueries({
            queryKey: ["notifications", "unread"],
          });
        },
      )
      .subscribe((status, err) => {
        console.log("Realtime status:", status);
        if (err) console.error("Realtime error:", err);
        if (status === "CHANNEL_ERROR") {
          console.error("Channel error details:", err);
        }
      });

    return () => {
      supabase.removeChannel(channel);
    };
  }, [queryClient, userId]);

  const { mutate: markAsRead, isPending } = useMutation({
    mutationFn: async (notificationId) => {
      const { data, error } = await supabase
        .from("notifications")
        .update({ is_read: true })
        .eq("id", notificationId)
        .select() // ← Good to return the updated row
        .single();

      if (error) throw new Error(error.message);
      return data;
    },

    onSuccess: (updatedNotification) => {
      // Best approach: Invalidate both queries
      queryClient.invalidateQueries({
        queryKey: ["notifications", "unread"],
      });

      queryClient.invalidateQueries({
        queryKey: ["notifications", "archived"],
      });

      // Optional: More precise invalidation if you want
      // queryClient.invalidateQueries({ queryKey: ["notifications"] });
    },
  });

  const { mutate: markAllAsRead, isPending: isMarkAllPending } = useMutation({
    mutationFn: async () => {
      // Təhlükəsizlik üçün userId-nin mövcudluğunu yoxlayırıq
      if (!userId) throw new Error("İstifadəçi tapılmadı");

      const { data, error } = await supabase
        .from("notifications")
        .update({ is_read: true }) // Hər şeyi true et
        .eq("user_id", userId) // Yalnız cari istifadəçinin bildirişlərini
        .eq("is_read", false); // Yalnız hələ oxunmamış olanları (performans üçün)

      if (error) throw new Error(error.message);
      return data;
    },

    // OPTIMISTIC UPDATE: Düyməyə basan an UI-ı saniyə daxilində təmizləyirik
    onMutate: async () => {
      // Aktiv sorğuları ləğv edirik
      await queryClient.cancelQueries({ queryKey: ["notifications"] });

      // Hər ehtimala qarşı mövcud keşlərin nüsxəsini götürürük (Rollback üçün)
      const previousUnread = queryClient.getQueryData([
        "notifications",
        "unread",
      ]);
      const previousArchived = queryClient.getQueryData([
        "notifications",
        "archived",
      ]);

      // 1. Aktiv (Oxunmamış) bildirişlərin keşini dərhal boş massiv edirik
      queryClient.setQueryData(["notifications", "unread"], []);

      // 2. Aktivdə olan bütün bildirişləri götürüb Arxiv keşinin ən başına yapışdırırıq
      if (previousUnread && previousUnread.length > 0) {
        queryClient.setQueryData(["notifications", "archived"], (old) => {
          // useInfiniteQuery formatına uyğun olaraq datanı yeniləyirik
          // Əgər infinite query istifadə edirsənsə, struktur pages daxilində olur:
          if (old?.pages) {
            const updatedFirstPage = [
              ...previousUnread.map((n) => ({ ...n, is_read: true })),
              ...old.pages[0],
            ];
            return {
              ...old,
              pages: [updatedFirstPage, ...old.pages.slice(1)],
            };
          }

          // Əgər standart massivdirsə (sadə format):
          const formattedUnread = previousUnread.map((n) => ({
            ...n,
            is_read: true,
          }));
          return [...formattedUnread, ...(old || [])];
        });
      }

      return { previousUnread, previousArchived };
    },

    // Xəta baş verərsə, köhnə datanı geri qaytar (İnternet kəsilərsə və s.)
    onError: (err, variables, context) => {
      if (context?.previousUnread) {
        queryClient.setQueryData(
          ["notifications", "unread"],
          context.previousUnread,
        );
      }
      if (context?.previousArchived) {
        queryClient.setQueryData(
          ["notifications", "archived"],
          context.previousArchived,
        );
      }
    },

    // Hər bir halda backend ilə 100% sinxronizasiya et
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
    },
  });

  const unreadCount = unreadNotifications?.length;

  return {
    unreadNotifications,
    archivedNotifications,
    archivedNotificationsLoading,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    unreadCount,
    markAsRead,
    markAllAsRead,
    isMarkAllPending,
    isPending,
  };
}
