import OpenAI from "openai";
import { openai_key } from "./constants";

const openAi = openai_key
  ? new OpenAI({ apiKey: openai_key, dangerouslyAllowBrowser: true })
  : null;

export default openAi;
