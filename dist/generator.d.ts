import { ImageConfig, GenerationResult } from './types';
declare class ImageGenerator {
    private browser;
    private templatesDir;
    private outputDir;
    constructor();
    init(): Promise<void>;
    close(): Promise<void>;
    private generateQR;
    private loadImage;
    private loadTemplate;
    generate(config: ImageConfig): Promise<string>;
    generateBatch(configs: ImageConfig[]): Promise<GenerationResult[]>;
}
export default ImageGenerator;
//# sourceMappingURL=generator.d.ts.map