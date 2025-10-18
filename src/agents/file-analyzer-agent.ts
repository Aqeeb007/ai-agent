import { Agent, run } from '@openai/agents';
import { loadFile } from '../tools';

class FileAnalyzerAgent {
    private agent;

    constructor() {

        const agent = new Agent({
            name: 'file-analyzer-agent',
            model: 'gpt-4o-mini',
            instructions: `
            You are a Data Analysis Agent.
You received a dataset summary and missing value report.
Provide:
1. Summary of what the data likely represents.
2. Detect any anomalies or suspicious patterns.
3. Suggest improvements or cleaning steps.`,
            tools: [loadFile],

        });

        this.agent = agent;

    }

    async run(query: string) {
        if (!this.agent) {
            throw new Error("Agent not initialized.");
        }

        const result = await run(this.agent, query);
        return result.finalOutput;
    }

}

export default new FileAnalyzerAgent();