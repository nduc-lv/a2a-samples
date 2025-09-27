import { genkit } from "genkit/beta";
import { anthropic, claude37Sonnet } from 'genkitx-anthropic';
import { defineCodeFormat } from "./code-format.js";
import { claude35Sonnet } from "@genkit-ai/vertexai/modelgarden";


// DEFINE AI MODEL
export const ai = genkit(
    {
        plugins: [anthropic()],
        model: claude37Sonnet
    }
);
defineCodeFormat(ai)
export { z } from "genkit/beta";

