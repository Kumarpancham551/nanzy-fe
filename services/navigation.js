export const navigateToDashboard = () => {
  const router = useRouter();
  console.log("Navigating...");

  try {
    // Check for redirect query first
    const redirectPath = router.currentRoute.value?.query?.redirect;
    localStorage.setItem("redirectPath", redirectPath);
    if (redirectPath) {
      return router.push(redirectPath); // Prioritize redirect over role-based navigation
    }

    const currentUser = localStorage.getItem("user");
    if (currentUser) {
      const parsedUser = JSON.parse(currentUser);
      if (parsedUser && typeof parsedUser === "object") {
        if (parsedUser.role === "Candidate") {
          router.push("/candidate");
        } else if (parsedUser.role === "Company") {
          router.push("/dashboard");
        } else if (parsedUser.role === "SuperAdmin") {
          router.push("/admin/dashboard");
        } else {
          const queryParams = router.currentRoute?.value?.query || {};
          // console.log("queryParams: ", queryParams);
          if (Object.keys(queryParams).length > 0) {
            router.push("/dashboard");
          } else {
            router.push("/choose");
          }
        }
      }
    }
  } catch (error) {
    console.error("Error navigating to dashboard!", error.message);
    // TODO: Add error page if needed
    router.push('/user-registration/login');
  }
};
