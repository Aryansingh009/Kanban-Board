export const mockApiCall = () => {
  return new Promise((resolve, reject) => {
    const delay = Math.floor(Math.random() * 1000) + 1000;
    const fail = Math.random() < 0.2;

    setTimeout(() => {
      if (fail) reject();
      else resolve();
    }, delay);
  });
};
