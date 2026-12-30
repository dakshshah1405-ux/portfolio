import {
  siPython, siTypescript, siJavascript, siGo, siCplusplus, siC,
  siFastapi, siDjango, siFlask, siNodedotjs, siNextdotjs, siJsonwebtokens,
  siPostgresql, siApachekafka, siReact, siTailwindcss, siVite,
  siPytorch, siNumpy, siPandas, siOpencv, siNvidia, siClaude, siLangchain,
  siVercel, siDocker, siKubernetes, siGithubactions, siLinux, siGit,
  siPytest, siVitest,
} from "simple-icons";

export type Icon = { path: string; hex: string };

export const ICONS: Record<string, Icon> = {
  python: siPython, typescript: siTypescript, javascript: siJavascript,
  go: siGo, cpp: siCplusplus, c: siC,
  fastapi: siFastapi, django: siDjango, flask: siFlask,
  node: siNodedotjs, next: siNextdotjs, jwt: siJsonwebtokens,
  postgres: siPostgresql, kafka: siApachekafka,
  react: siReact, tailwind: siTailwindcss, vite: siVite,
  pytorch: siPytorch, numpy: siNumpy, pandas: siPandas,
  opencv: siOpencv, nvidia: siNvidia, claude: siClaude, langgraph: siLangchain,
  vercel: siVercel, docker: siDocker, k8s: siKubernetes,
  ghactions: siGithubactions, linux: siLinux, git: siGit,
  pytest: siPytest, vitest: siVitest,
};
