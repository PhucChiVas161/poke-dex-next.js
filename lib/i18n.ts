export const locales = ["vi", "en"] as const;

export type Locale = (typeof locales)[number];

export interface Dictionary {
    appName: string;
    heroEyebrow: string;
    heroTitle: string;
    heroDescription: string;
    searchLabel: string;
    searchPlaceholder: string;
    totalPokemon: string;
    loadedPokemon: string;
    pageLabel: string;
    searchQuery: string;
    listEmptyTitle: string;
    listEmptyDescription: string;
    loadMore: string;
    loadingMore: string;
    loadMoreError: string;
    endOfList: string;
    detailEyebrow: string;
    detailTitle: string;
    detailStatsEyebrow: string;
    detailStatsTitle: string;
    detailTypingEyebrow: string;
    detailTypingTitle: string;
    detailHeight: string;
    detailWeight: string;
    detailAbilities: string;
    detailBaseExperience: string;
    noArtwork: string;
    totalStats: string;
    backHome: string;
    notFoundEyebrow: string;
    notFoundTitle: string;
    notFoundDescription: string;
    errorTitle: string;
    errorDescription: string;
    retry: string;
    localeLabel: string;
    switchToEnglish: string;
    switchToVietnamese: string;
}

const dictionaries: Record<Locale, Dictionary> = {
    vi: {
        appName: "Pokédex Explorer",
        heroEyebrow: "Trình duyệt Pokémon",
        heroTitle: "Khám phá thế giới Pokémon",
        heroDescription:
            "Tra cứu hàng trăm Pokémon với đầy đủ thông tin về sức mạnh, hệ và chuỗi tiến hóa trong một trải nghiệm mượt mà.",
        searchLabel: "Tìm Pokémon theo tên",
        searchPlaceholder: "Nhập tên Pokémon...",
        totalPokemon: "Tổng Pokémon",
        loadedPokemon: "Đã tải",
        pageLabel: "Trang",
        searchQuery: "Từ khóa",
        listEmptyTitle: "Không có Pokémon phù hợp",
        listEmptyDescription: "Hãy thử một tên khác hoặc xoá ô tìm kiếm để quay lại danh sách đầy đủ.",
        loadMore: "Tải thêm",
        loadingMore: "Đang tải thêm...",
        loadMoreError: "Không thể tải thêm Pokémon. Hãy thử lại.",
        endOfList: "Đã tới cuối danh sách.",
        detailEyebrow: "Chi tiết Pokémon",
        detailTitle: "Chi tiết",
        detailStatsEyebrow: "Chỉ số chiến đấu",
        detailStatsTitle: "Hiệu suất chiến đấu",
        detailTypingEyebrow: "Hệ",
        detailTypingTitle: "Tổng quan hệ",
        detailHeight: "Chiều cao",
        detailWeight: "Cân nặng",
        detailAbilities: "Kỹ năng",
        detailBaseExperience: "Kinh nghiệm gốc",
        noArtwork: "Không có hình",
        totalStats: "Tổng",
        backHome: "Về trang chủ",
        notFoundEyebrow: "Không tìm thấy",
        notFoundTitle: "Không tìm thấy Pokémon này.",
        notFoundDescription: "Đường dẫn có thể không hợp lệ hoặc Pokémon đó không tồn tại trong API.",
        errorTitle: "Đã xảy ra lỗi",
        errorDescription: "Pokédex hiện không tải được dữ liệu. Hãy thử lại hoặc quay về trang chủ.",
        retry: "Thử lại",
        localeLabel: "Ngôn ngữ",
        switchToEnglish: "English",
        switchToVietnamese: "Tiếng Việt",
    },
    en: {
        appName: "Pokédex Explorer",
        heroEyebrow: "Pokémon browser",
        heroTitle: "Explore the Pokémon World",
        heroDescription:
            "Browse hundreds of Pokémon with detailed information on stats, types, and evolution chains in a smooth experience.",
        searchLabel: "Search Pokémon by name",
        searchPlaceholder: "Type a Pokémon name...",
        totalPokemon: "Total Pokémon",
        loadedPokemon: "Loaded",
        pageLabel: "Page",
        searchQuery: "Query",
        listEmptyTitle: "No matching Pokémon",
        listEmptyDescription: "Try a different name or clear the search field to return to the full list.",
        loadMore: "Load more",
        loadingMore: "Loading more...",
        loadMoreError: "Unable to load more Pokémon. Please try again.",
        endOfList: "You reached the end of the list.",
        detailEyebrow: "Pokémon detail",
        detailTitle: "Detail",
        detailStatsEyebrow: "Battle stats",
        detailStatsTitle: "Battle performance",
        detailTypingEyebrow: "Typing",
        detailTypingTitle: "Type summary",
        detailHeight: "Height",
        detailWeight: "Weight",
        detailAbilities: "Abilities",
        detailBaseExperience: "Base experience",
        noArtwork: "No artwork",
        totalStats: "Total",
        backHome: "Back home",
        notFoundEyebrow: "Not found",
        notFoundTitle: "This Pokémon could not be found.",
        notFoundDescription: "The route may be invalid or the Pokémon does not exist in the API.",
        errorTitle: "Something went wrong",
        errorDescription: "The Pokédex could not load data right now. Retry the request or go back home.",
        retry: "Try again",
        localeLabel: "Language",
        switchToEnglish: "English",
        switchToVietnamese: "Tiếng Việt",
    },
};

export function hasLocale(locale: string): locale is Locale {
    return locales.includes(locale as Locale);
}

export function getDictionarySync(locale: Locale): Dictionary {
    return dictionaries[locale];
}

export async function getDictionary(locale: Locale): Promise<Dictionary> {
    return dictionaries[locale];
}
