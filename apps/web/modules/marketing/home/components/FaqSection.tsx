import { cn } from "@ui/lib";
import { useTranslations } from "next-intl";

export function FaqSection({ className }: { className?: string }) {
	const t = useTranslations();

	const items = [
		{
			question: "What video formats are supported?",
			answer: "We support all major video formats including MP4, MOV, AVI, and WebM. Videos are automatically optimized for social media platforms.",
		},
		{
			question: "Can I use my own videos and images?",
			answer: "Yes! You can upload your own media files or use our built-in library of stock videos and images. All your content is stored securely in the cloud.",
		},
		{
			question: "How do animations work?",
			answer: "Our animation tools let you add dynamic effects to your posts. Choose from preset animations or create custom ones using our timeline editor. All animations are optimized for smooth playback.",
		},
		{
			question: "Which social media platforms are supported?",
			answer: "You can create posts optimized for Instagram, TikTok, Twitter, Facebook, LinkedIn, and YouTube Shorts. Each platform has specific size and format requirements that we handle automatically.",
		},
		{
			question: "Is there a limit on file size?",
			answer: "File size limits depend on your plan. Free plans have basic limits, while paid plans offer higher limits for larger video files and more storage space.",
		},
		{
			question: "Can I schedule posts?",
			answer: "Yes! You can schedule your posts to be published at specific times across different social media platforms. Manage all your content from one dashboard.",
		},
	];

	if (!items) {
		return null;
	}

	return (
		<section
			className={cn("scroll-mt-20 border-t py-12 lg:py-16", className)}
			id="faq"
		>
			<div className="container max-w-5xl">
				<div className="mb-12 lg:text-center">
					<h1 className="mb-2 font-bold text-4xl lg:text-5xl">
						{t("faq.title")}
					</h1>
					<p className="text-lg opacity-50">{t("faq.description")}</p>
				</div>
				<div className="grid grid-cols-1 gap-4 md:grid-cols-2">
					{items.map((item, i) => (
						<div
							key={`faq-item-${i}`}
							className="rounded-lg bg-card border p-4 lg:p-6"
						>
							<h4 className="mb-2 font-semibold text-lg">
								{item.question}
							</h4>
							<p className="text-foreground/60">{item.answer}</p>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
