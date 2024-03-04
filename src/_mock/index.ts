import Mock from "mockjs";

Mock.mock("/api/user/login", "get", () => {
  return {
    errno: 0,
    data: {
      name: Date.now(),
    },
  };
});

export {};
