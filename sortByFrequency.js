function sortByFrequency(arr) {
    const frequency = {};
    for (const num of arr) {
        frequency[num] = (frequency[num] || 0) + 1;
    }
    console.log('Frequency map:', frequency);
    console.log('Array:', arr);
    console.log('\n--- Starting sort comparisons ---\n');
    
    // Sort by frequency in descending order (most frequent first)
    // Comparator function: (a, b) => frequency[b] - frequency[a]
    // - If result > 0: b comes before a (b is more frequent)
    // - If result < 0: a comes before b (a is more frequent)
    // - If result = 0: keep original order (same frequency)
    const sortedArr = arr.sort((a, b) => {
        const freqA = frequency[a];
        const freqB = frequency[b];
        const result = freqB - freqA;
        
        console.log(`Comparing: ${a} (freq: ${freqA}) vs ${b} (freq: ${freqB})`);
        console.log(`  Calculation: frequency[${b}] - frequency[${a}] = ${freqB} - ${freqA} = ${result}`);
        
        if (result > 0) {
            console.log(`  → ${b} comes BEFORE ${a} (${b} is more frequent)`);
        } else if (result < 0) {
            console.log(`  → ${a} comes BEFORE ${b} (${a} is more frequent)`);
        } else {
            console.log(`  → Keep order (same frequency)`);
        }
        console.log('');
        
        return result;
    });
    
    console.log('--- Sort complete ---\n');
    
    return sortedArr.join(' ');
}

console.log(sortByFrequency([1, 2, 2, 3, 3, 3]))