import ai from './agent';
export async function POST(req: Request) {
const { prompt } = await req.json();
const response = await ai.models.generateContent({
model: 'gemini-2.5-flash',
contents: prompt,
});
return Response.json({ text: response.text });
}
