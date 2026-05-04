import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { supabase } from "../../../../shared/api/supabase";
import { setAuth } from "../slice";

export const useAuthInitializer = () => {
  const dispatch = useDispatch();
  console.log(supabase);

  useEffect(() => {
    let mounted = true;

    const initAuth = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (mounted) {
        if (session) {
          dispatch(setAuth({ user: session.user, session }));
        } else {
          dispatch(setAuth(null));
        }
      }
    };

    initAuth();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (mounted) {
        if (session) {
          dispatch(setAuth({ user: session.user, session }));
        } else {
          dispatch(setAuth(null));
        }
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [dispatch]);
};
