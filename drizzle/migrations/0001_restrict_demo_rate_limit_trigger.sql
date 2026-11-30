REVOKE EXECUTE ON FUNCTION public.limit_demo_requests() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.limit_demo_requests() TO service_role;