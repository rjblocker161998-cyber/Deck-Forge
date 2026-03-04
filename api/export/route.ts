export async function POST(req: Request) {
    try {
        const body = await req.json();

        const res = await fetch("http://127.0.0.1:8000/export-ppt", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body),
        });

        if (!res.ok) {
            const errorText = await res.text();
            return new Response(errorText, { status: res.status });
        }

        const blob = await res.blob();

        return new Response(blob, {
            headers: {
                "Content-Type":
                    "application/vnd.openxmlformats-officedocument.presentationml.presentation",
                "Content-Disposition": 'attachment; filename="deck.pptx"',
            },
        });
    } catch (error) {
        console.error("Export proxy error:", error);
        return new Response("Failed to generate PPTX", { status: 500 });
    }
}
