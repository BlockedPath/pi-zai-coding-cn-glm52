import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";

const ZAI_CODING_CN_BASE_URL = "https://open.bigmodel.cn/api/coding/paas/v4";

export default function registerZaiCodingCnGlm52(pi: ExtensionAPI) {
  // Re-register the built-in ZAI Coding Plan (China) provider with the current
  // built-in model list plus GLM-5.2. This keeps the provider usable on pi
  // versions where GLM-5.2 has not landed yet.
  pi.registerProvider("zai-coding-cn", {
    name: "ZAI Coding Plan (China)",
    baseUrl: ZAI_CODING_CN_BASE_URL,
    apiKey: "$ZAI_CODING_CN_API_KEY",
    api: "openai-completions",
    models: [
      {
        id: "glm-4.5-air",
        name: "GLM-4.5-Air",
        reasoning: true,
        input: ["text"],
        cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
        contextWindow: 131072,
        maxTokens: 98304,
        compat: {
          supportsDeveloperRole: false,
          thinkingFormat: "zai",
        },
      },
      {
        id: "glm-4.7",
        name: "GLM-4.7",
        reasoning: true,
        input: ["text"],
        cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
        contextWindow: 204800,
        maxTokens: 131072,
        compat: {
          supportsDeveloperRole: false,
          thinkingFormat: "zai",
          zaiToolStream: true,
        },
      },
      {
        id: "glm-5-turbo",
        name: "GLM-5-Turbo",
        reasoning: true,
        input: ["text"],
        cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
        contextWindow: 200000,
        maxTokens: 131072,
        compat: {
          supportsDeveloperRole: false,
          thinkingFormat: "zai",
          zaiToolStream: true,
        },
      },
      {
        id: "glm-5.1",
        name: "GLM-5.1",
        reasoning: true,
        input: ["text"],
        cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
        contextWindow: 200000,
        maxTokens: 131072,
        compat: {
          supportsDeveloperRole: false,
          thinkingFormat: "zai",
          zaiToolStream: true,
        },
      },
      {
        id: "glm-5.2",
        name: "GLM-5.2",
        reasoning: true,
        input: ["text"],
        cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
        contextWindow: 1000000,
        maxTokens: 131072,
        compat: {
          supportsDeveloperRole: false,
          thinkingFormat: "zai",
          zaiToolStream: true,
        },
      },
      {
        id: "glm-5v-turbo",
        name: "GLM-5V-Turbo",
        reasoning: true,
        input: ["text", "image"],
        cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
        contextWindow: 200000,
        maxTokens: 131072,
        compat: {
          supportsDeveloperRole: false,
          thinkingFormat: "zai",
          zaiToolStream: true,
        },
      },
    ],
  });
}
