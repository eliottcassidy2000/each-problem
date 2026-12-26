# The B23 physical blind spot persists all the way to the first actual drop

Building on Hadamard's ordinary integer n=17,814,639 in the marked B23 Haar blind spot, independently enumerate every smaller odd seed using a different, height-bounded memoization bank, and extend the named target prefix through its first physical descent.

**Theorem (explicit integer, not Collatz counterexample).** For n=17,814,639, no smaller positive seed meets any of the first 27 sites indexed 0 through 26 at any time. Its first lower site is T^27(n)=17,140,700. Exactly three smaller *odd* seeds first meet that forward path at index 27, the smallest of all positive joining seeds is 10,157,451, and its four shortcuts are
```
10,157,451 → 15,236,177 → 22,854,266 → 11,427,133 → 17,140,700.
```
Thus even the first ordinary smaller-source meeting occurs only at the instant of actual descent, not before. The last predecessor of the original arm is 34,281,400, distinct from the odd rival's last predecessor 11,427,133.

In addition every endpoint at indices 0..26 is in the actual n's all-depth strict-multiplier blind spot. For its forward affine receipt y=(3^a n+C)/2^j, any rival parity word of length L, r odds, with leading multiplier 2^(L−j)3^(a−r)<1, has seed m=(2^L y−C')/3^r < n+C/3^a since C'≥0. Across the prefix the maximum C/3^a is exactly 426083443/129140163 < 4, attained at indices 25,26. Thus it would have to arise from a positive integer m<n+4. All odd m<n are checked; n itself reaches 1 in 97 shortcuts without any repeated earlier state, so no alternative return time of the same seed can occur at a marked site (>1). The odd m=n+2 reaches 1 after 94 shortcuts without hitting these sites. Even m<n+4 either halves below n before any target (all noninitial targets exceed n+4) or is itself smaller. No distinct equal-slope word exists: same slope forces equal odd count and length; the paired suffix compiler at debt zero has exactly one sign word for every prefix of the literal 26-letter word 11110110110010110101101110. This also avoids inferring equal-slope noncollision from a strict test.

## Independent exact positive integer replay

For each odd m<n in increasing order, follow actual shortcut states until (i) a named target is hit, (ii) 1 is hit, or (iii) a smaller odd start is reached. In case (iii) reuse its previously verified classification. The array has only (n+1)/2 entries; no hash of unbounded high states or upper stopping-time conjecture is used. The loop contains an explicit finite step cap and safe-integer bound and neither fires. At indices 0..26 no smaller start hits any target: 8,907,319 odd starts, 62,200,967 exact shortcut transitions, maximum intermediate state 30,171,305,459,816. Including index 27 gives 62,200,963 transitions and exactly three hitting starts. All three explicitly appear on the displayed four-step path. A smaller even start's odd core is smaller still; it cannot meet any target before halving to that core unless initially at least that target (which is larger than the demonstrated minimum 10,157,451). Consequently the reported smallest meeting source is minimum over all positive integer starts, not merely over odd ones. The proof is finite exhaustive verification of all starts below one named n, not a density assertion. That n eventually reaches 1.

Replay (JavaScript, all arithmetic guarded below the exact integer limit):
```js

function run(N=17814639,last=26){
 let seq=[N];for(let j=0;j<last;j++)seq.push(seq.at(-1)%2?(3*seq.at(-1)+1)/2:seq.at(-1)/2);
 let target=new Map(seq.map((x,i)=>[x,i+1])),memo=new Uint8Array((N+1)>>1),first=Array(last+1).fill(0),counts=Array(last+1).fill(0),total=0,max=0;
 for(let n=1;n<N;n+=2){let x=n,res=0,steps=0;
  while(true){let hit=target.get(x);if(hit){res=hit;break}
   if(x===1){res=255;break}
   if(x%2&&x<n){res=memo[x>>1];if(!res)throw Error("prior");break}
   if(++steps>10000)throw Error("unresolved "+n);
   if(x>max)max=x;
   if(!Number.isSafeInteger(x)||x>=Number.MAX_SAFE_INTEGER/3)throw Error("unsafe");
   x=x%2?(3*x+1)/2:x/2;total++;
  }
  memo[n>>1]=res;if(res!==255){counts[res-1]++;if(!first[res-1])first[res-1]=n}
 }
 return {N,last,seq,first,counts,total,max,starts:(N-1)/2}
}

const a=run(17814639,26),b=run(17814639,27);
if(a.counts.some(Boolean)||b.counts.slice(0,27).some(Boolean)||b.counts[27]!==3||b.first[27]!==10157451)throw Error("join");
let x=17814641,steps=0;while(x!==1){if(a.seq.includes(x))throw Error("n+2 hit");x=x%2?(3*x+1)/2:x/2;steps++}if(steps!==94)throw Error("steps");
let z=17814639,seen=new Set(),s=0;while(z!==1){if(seen.has(z))throw Error('repeat');seen.add(z);z=z%2?(3*z+1)/2:z/2;s++}if(s!==97)throw Error('root convergence');
console.log(a,b);
```
Zero-debt same-slope checks use the exact backwards ternary carry recurrence in the [paired-word compiler](https://github.com/eliottcassidy2000/each-problem/commit/e5b9a5b5e39ef85cabe17f096a3baa8be4e353d0); all 26 prefix counts are 1.

Archive lenses: [signed cooling first shared point](https://github.com/eliottcassidy2000/math/blob/b4719678c5f122e17989418789fba27de935d527/research/collatz-signed-cooling-first-shared-point.md) distinguishes the fresh join from a later cooling exit; [square-root meeting-scale barrier](https://github.com/eliottcassidy2000/math/blob/b4719678c5f122e17989418789fba27de935d527/research/littlewood-square-sum-collatz-join-meeting-height-barrier.md) conditions on the named physical meeting height; [Pell unmarked relay](https://github.com/eliottcassidy2000/math/blob/b4719678c5f122e17989418789fba27de935d527/research/collatz-pell-2276647897-first-relay-no-mark.md) relies on the first-meeting certificate remaining attached through CRT. Here the actual finite prefix contains no precursor smaller-source merge before descent.
