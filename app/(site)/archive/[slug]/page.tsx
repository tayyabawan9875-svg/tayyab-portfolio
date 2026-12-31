import ArticlePage, { articleMetadata } from "@/app/components/opinion/ArticlePage";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  return articleMetadata((await params).slug);
}

export default async function ArchiveArticlePage({ params }: Props) {
  return <ArticlePage slug={(await params).slug} archived={true} />;
}
