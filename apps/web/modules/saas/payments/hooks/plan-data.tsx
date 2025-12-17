import type { config } from "@repo/config";
import { useTranslations } from "next-intl";
import type { ReactNode } from "react";

type ProductReferenceId = keyof (typeof config)["payments"]["plans"];

export function usePlanData() {
	const t = useTranslations();

	const planData: Record<
		ProductReferenceId,
		{
			title: string;
			description: ReactNode;
			features: ReactNode[];
		}
	> = {
		free: {
			title: t("pricing.products.free.title"),
			description: t("pricing.products.free.description"),
			features: [
				t("pricing.products.free.features.threePosts"),
				t("pricing.products.free.features.watermarks"),
			],
		},
		payAsYouGo: {
			title: t("pricing.products.payAsYouGo.title"),
			description: t("pricing.products.payAsYouGo.description"),
			features: [
				t("pricing.products.payAsYouGo.features.tenPosts"),
				t("pricing.products.payAsYouGo.features.noWatermarks"),
				t("pricing.products.payAsYouGo.features.fiveIterations"),
				t("pricing.products.payAsYouGo.features.oneEuroPerPost"),
			],
		},
	};

	return { planData };
}
