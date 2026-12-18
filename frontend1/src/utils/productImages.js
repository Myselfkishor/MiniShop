
export function getProductImage(product) {
    const name = product?.name?.toLowerCase() || "";

    // Database image takes priority
    const savedImage = product?.image?.trim();

    if (
        savedImage &&
        /^https?:\/\//i.test(savedImage) &&
        !savedImage.includes("](")
    ) {
        return savedImage;
    }

    // Specific products first
    const imageMap = [
        {
            keywords: ["iphone"],
            url: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=1000"
        },
        {
            keywords: ["samsung"],
            url: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=1000"
        },
        {
            keywords: ["headphone", "earphone"],
            url: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1000"
        },
        {
            keywords: ["laptop", "computer", "hp", "dell"],
            url: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=1000"
        },
        {
            keywords: ["bike", "motorcycle"],
            url: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=1000"
        },
        {
            keywords: ["notebook", "book"],
            url: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=1000"
        },
        {
            keywords: ["watch"],
            url: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1000"
        },
        {
            keywords: ["shoe", "sneaker"],
            url: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1000"
        },
        {
            keywords: ["camera", "dslr"],
            url: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=1000"
        },
        {
            keywords: ["tablet", "ipad"],
            url: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=1000"
        },
        {
            keywords: ["backpack", "bag"],
            url: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=1000"
        },
        {
            keywords: ["tshirt", "shirt"],
            url: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=1000"
        },
        {
            keywords: ["office chair", "chair"],
            url: "https://images.unsplash.com/photo-1505843490701-5be5d1b3f7c2?w=1000"
        },
        {
            keywords: ["sofa"],
            url: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1000"
        },
        {
            keywords: ["speaker"],
            url: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=1000"
        },
        {
            keywords: ["phone", "mobile"],
            url: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=1000"
        }
    ];

    const matched = imageMap.find(item =>
        item.keywords.some(keyword => name.includes(keyword))
    );

    return matched?.url ||
        "https://placehold.co/800x600/eef2ff/334155?text=MiniShop+Product";
}
