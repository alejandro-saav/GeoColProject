export default function buildCsvBlob(csvString: string) {
    const blob = new Blob([csvString], {type: "text/csv"});
    return blob;
}