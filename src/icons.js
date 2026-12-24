// Logos from simple-icons, by the names used in data.js. A skill without a logo shows its short name instead.
import {
  siC, siCplusplus, siDocker, siExpress, siFigma, siGit, siGithubactions, siJavascript, siLinux, siMongodb,
  siMysql, siNestjs, siNextdotjs, siNodedotjs, siOpenjdk, siPostgresql, siPostman, siPrisma, siPython, siPytorch, siReact,
  siScikitlearn, siTailwindcss, siTensorflow, siTypescript,
} from "simple-icons";

export const ICONS = {
  Python: siPython.path, TypeScript: siTypescript.path, JavaScript: siJavascript.path, Java: siOpenjdk.path, C: siC.path, "C++": siCplusplus.path,
  React: siReact.path, "Next.js": siNextdotjs.path, "Node.js": siNodedotjs.path, NestJS: siNestjs.path, Express: siExpress.path, "Tailwind CSS": siTailwindcss.path,
  PyTorch: siPytorch.path, TensorFlow: siTensorflow.path, "scikit-learn": siScikitlearn.path,
  PostgreSQL: siPostgresql.path, MongoDB: siMongodb.path, MySQL: siMysql.path, Prisma: siPrisma.path,
  Docker: siDocker.path, Git: siGit.path, "GitHub Actions": siGithubactions.path, Linux: siLinux.path, Postman: siPostman.path, Figma: siFigma.path,
};

export const SHORT = { LightGBM: "LGB", XGBoost: "XGB", Recommenders: "Rec", LLMs: "LLM", "Retrieval (RAG)": "RAG", Photoshop: "Ps", MATLAB: "Mat" };
