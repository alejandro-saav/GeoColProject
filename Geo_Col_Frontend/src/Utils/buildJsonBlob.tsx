export default function buildJsonBlob(jsonString: string): Blob {
    const blob = new Blob([jsonString], { type: "application/json" });
    return blob;
}