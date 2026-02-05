export interface ImageConfig {
    template: string;
    content?: {
        title?: string;
        body?: string;
        author?: string;
        subtitle?: string;
        hashtags?: string;
    };
    images?: {
        background?: string;
        logo?: string;
        avatar?: string;
    };
    qr?: string;
    output?: string;
    dimensions?: {
        width?: number;
        height?: number;
    };
}
export interface GenerationResult {
    success: boolean;
    path?: string;
    error?: string;
}
//# sourceMappingURL=types.d.ts.map