/**
 * Lost & Found AI - Visual & Text Matching Engine
 * 
 * Compares lost item queries against reported found items,
 * calculating multi-factor similarity confidence (1-100%).
 */

export const CATEGORIES = {
  ELECTRONICS: { label: 'Electronics & Gadgets', icon: 'Headphones', color: 'blue' },
  ID_CARDS: { label: 'ID Cards & College Passes', icon: 'CreditCard', color: 'emerald' },
  KEYS: { label: 'Keys & Keychains', icon: 'Key', color: 'amber' },
  BOOKS: { label: 'Notebooks & Textbooks', icon: 'BookOpen', color: 'purple' },
  VALUABLES: { label: 'Wallets & Bags', icon: 'Briefcase', color: 'rose' },
  PERSONAL: { label: 'Watches, Glasses & Accessories', icon: 'Watch', color: 'cyan' },
};

export function matchItemWithFoundList(queryTitle, queryCategory, queryLocation, foundItemsList) {
  const queryLower = (queryTitle || '').toLowerCase();
  
  return foundItemsList.map(item => {
    let score = 20; // Base score
    const matchedReasons = [];

    // Category match
    if (item.categoryKey === queryCategory) {
      score += 35;
      matchedReasons.push(`Category Match: ${item.categoryName}`);
    }

    // Location proximity match
    if (item.location.toLowerCase().includes((queryLocation || '').toLowerCase()) || (queryLocation || '').toLowerCase().includes(item.location.toLowerCase())) {
      score += 25;
      matchedReasons.push(`Location Proximity: ${item.location}`);
    }

    // Keyword matching
    const itemTitleLower = item.title.toLowerCase();
    const itemDescLower = item.description.toLowerCase();

    const queryWords = queryLower.split(' ').filter(w => w.length > 2);
    let keywordHits = 0;

    queryWords.forEach(word => {
      if (itemTitleLower.includes(word) || itemDescLower.includes(word)) {
        keywordHits += 1;
      }
    });

    if (keywordHits > 0) {
      const kwScore = Math.min(keywordHits * 10, 20);
      score += kwScore;
      matchedReasons.push(`Keyword Similarity (${keywordHits} terms)`);
    }

    const confidenceScore = Math.min(Math.max(score, 10), 98);

    return {
      item,
      confidenceScore,
      matchedReasons,
      securityQuestion: item.securityQuestion || `What specific unique marking or identifier is on this ${item.categoryName}?`
    };
  }).sort((a, b) => b.confidenceScore - a.confidenceScore);
}
