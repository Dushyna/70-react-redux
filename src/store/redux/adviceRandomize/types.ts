export interface adviceRandomizerState{
    data: string[],
    error: string |undefined,
    status: "success" | "loading" | "error" | "default"
}