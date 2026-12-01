describe("background reader", () => {
  it("is ready after a short wait", async () => {
    let ready = false;
    setTimeout(() => {
      ready = true;
    }, Math.random() * 80);
    await new Promise((resolve) => setTimeout(resolve, 40));
    expect(ready).toBe(true);
  });
});
