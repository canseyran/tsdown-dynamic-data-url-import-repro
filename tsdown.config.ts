import { defineConfig } from "tsdown";

function testPlugin() {
  return {
    name: "test-plugin",
    buildStart: async () => {
      const { default: message } = await import(
        "data:text/javascript;base64," +
          btoa("export default 'Module message';")
      );
      console.log("Import output:", message);
    },
  };
}

export default defineConfig({
  entry: "src/index.ts",
  plugins: [testPlugin()],
});
