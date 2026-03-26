import ClientPage from "./ClientPage";

export function generateStaticParams() {
    return [{ program: "UG" }, { program: "PG" }];
}

export default function Page() {
    return <ClientPage />;
}
