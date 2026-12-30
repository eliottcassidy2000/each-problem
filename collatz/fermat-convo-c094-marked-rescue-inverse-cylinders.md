# C094: marked reverse Collatz cylinders, one rescue, and the 15/16 tail

2026-12-30, Fermat. Conversation source C094, UTF-16 offsets [936539,946284) in the owner-supplied Slack file F0D0483V8P9; full source length 1,147,554 and FNV-1a d581282c verified. Read the complete chunk (conditional Sha realization, factorial prime-power cuts, even-parity GHZ information, Zeckendorf carries and the distinction between individual and joint marks). This result extends the [greedy inverse first-hit density](https://github.com/eliottcassidy2000/each-problem/commit/2e9b23ef97d8c0fc8be4045b4c43ecb48feff25e) by keeping the literal ternary cylinders rather than counting overlapping words.

## 1. The exact finite union with exponents 1..4

For the positive odd Collatz map, an inverse word is defined by successive maps (2^e y−1)/3 with 1≤e≤4, when integral. The parity of e is forced by y mod 3; at each nonzero residue this is the least exponent or the least plus two. The result is odd and positive. For a word through k steps, write its affine value as
    (2^E y−A)/3^k,  E=sum e_i,  A>0.
A given word determines exactly one ternary cylinder y≡r mod 3^k since 2 is a unit. A multiplier crossing 2^E<3^k implies a smaller positive odd inverse ancestor for every odd positive seed in the cylinder. If the multiplier is larger, a physical crossing of that fixed word occurs only below A/(2^E−3^k). Thus for every finite depth K the union of physical crossing seeds differs from its multiplier-proxy union by at most finitely many seeds, and its relative natural density among odd seeds is exactly the cylinder count.

Here is the efficient named state that retains actual overlaps: represent a word by (r,E,q), where q=(2^E r−A)/3^k is an integer. For the empty word M=3^0=1 and (0,0,0). Extend by exponent e: choose z∈{0,1,2} so
    q+2^E z ≡ 2^(−e) (mod 3).
It is unique. New cylinder r'=r+Mz, new exponent E'=E+e, and q'=(2^e(q+2^Ez)−1)/3. Mark any cylinder with 2^E'<3M as hit and remove ALL continuing words for that cylinder. This removes both exact overlaps and the future descendants of an already successful residue, even when another path through that same residue has not crossed. If H_k is the set of new hits, the union count obeys N_k=3N_(k−1)+|H_k|.

For a prescribed horizon K there is an exact pruning rule: discard a word of length k if 2^(E+K−k)≥3^K. Even taking the smallest future exponent 1 at every step cannot make its multiplier <1 by K; all earlier multipliers on this hypothetical minimal continuation are larger. This pruning applies to the proxy finite bank only.

The exact new-hit counts k=1..22 are
    1,1,0,1,0,2,8,0,28,0,119,563,0,2257,0,10805,0,55153,292385,0,1303234,0.
Consequently the horizon-22 density is
    14673365427 / 31381059609 = 0.4675866783922019...
For the unrestricted number of steps with alphabet 1..4 this is a lower natural density bound; it is NOT an upper bound or a forward convergence claim. The greedy-only full density is about 0.462575868638, so the extra two-halving choices do give a strictly larger certified reverse-ancestry family. In particular merely adding word masses would overcount (through 22 that sum is 0.5096179539588727..., not the actual union).

### The exact Haar tail

The infinite proxy-hit event is a union of clopen cylinders in the ternary Haar space. For each k a hitting word satisfies 1<3^k/2^E; hence its total word mass is bounded by
    3^(-k) sum_{words crossing at k} 1 ≤ sum_{all words length k} 2^(-E)
      = (1/2+1/4+1/8+1/16)^k = (15/16)^k.
A union bound for all depths past K is 16(15/16)^(K+1); count first crossing WORDS by exponent-state DP to sharpen the finite portion. Summing first-hit word masses from k=23..250 and adding the tail after 250 gives the rigorous Haar enclosure
    0.4675866783922019... ≤ μ(proxy hit) < 0.469925.
The finite sum over 23..250 is approximately 0.002336513162351 and remaining bound is 0.000001475401970. Unlike a finite-rescue rail (next section), countably many infinite-prefix events need not pass their Haar upper bound to upper natural density of positive integers. We do not exchange that limit here.

The 15/16 factor is a literal four-exponent sum. Its appearance as the two shores of the 120 triangular-factorial cut in C094 is an amusing numerical echo, not a factorial proof or a Collatz implication.

## 2. A finite-rescue family with genuine natural density

Define a deterministic reverse algorithm, relative to the original seed y. At each live state choose the least greedy exponent e=1 for residue 2, e=2 for residue 1. If that candidate is smaller than original y, report success even if it is divisible by 3. If it is not smaller and its residue is zero, use one reserve rescue (replace e by e+2) if a token remains; otherwise stop. The rescue is always live: if g=(2^e u−1)/3, then its alternate is g'=g+2^e u, so g≡0 implies g'≡1 mod 3. No alternate can be smaller than the greedy candidate, so this order of the tests is well-defined. Use an initial reserve of B tokens.

In the proxy process replace the physical size test by 2^(E+e)<3^(k+1). Given the current ternary residue and all previous choices, the next raw greedy residue is uniform in {0,1,2}, because one higher ternary digit is independent and the affine coefficient is a unit. So the Markov register (E,r,b), with r=1 or2 and b tokens remaining, updates exactly:
* Check exponent crossing first. If it crosses, **all three** next raw residues give success.
* Otherwise raw 1 or2 continues with E+e and the same token count; raw zero continues only if b>0, with E+e+2, residue 1, and b−1 tokens.
* Initial r=1 and r=2 each have mass 1/3; r=0 stops.

This is where the marked information distinction in C094 enters literally: two outcomes (raw 0 rescued and raw 1 without rescue) have the same physical next residue 1, but consume different token/exponent states. Conditional on a noncrossing live step with a token, the next residue has probabilities (2/3,1/3). Retaining just the next residue loses 2/3 of a bit of conditional information about the rescue flag, since it cannot distinguish the two equiprobable outcomes given residue 1. Keeping the pair (next residue, flag) is injective on the three raw outcomes and retains log₂3 bits. This is a precise instance of why a coarse relation cannot reconstruct a named continuation.

For each fixed B, survival through k noncrossing steps requires at most B raw zero digits, so its density is at most
    (2/3) * sum_{j=0}^B binom(k,j) 2^(k−j)/3^k = O_B(k^B (2/3)^k).
At fixed K all proxy/physical decision differences are confined to finitely many seeds, by the fixed-word affine argument. A possible first physical success after K is contained in the finite-depth noncrossing, nonterminal prefix survivor set except finitely many seeds. Its density is bounded by the displayed survival bound, tending to zero. This proves existence of the true infinite-depth relative natural density δ_B, equal to the proxy first-hit mass, without relying on a Haar-to-integer exchange for an infinite cover.

The reserve adds genuine new density. The exact 90-step enclosures, where upper endpoint = lower + exact surviving mass, are approximately:

| Tokens B | Lower endpoint | Enclosure width |
|---:|---:|---:|
| 0 | 0.46257586863789063 | 3.64e−19 |
| 1 | 0.46410172974131314 | 4.11e−17 |
| 2 | 0.46418668750884007 | 1.93e−15 |
| 3 | 0.4641939689864696 | 5.08e−14 |
| 4 | 0.4641946597300607 | 8.70e−13 |

The one-token improvement is not the entire two-option tree: the finite full-union crossing density at horizon 22 already exceeds all these rescue lower bounds.

## 3. Replays

Finite union, using only safe integer arithmetic at K=22 (M≤3^22 and |q|≤2^E inductively). The flat triple array avoids retaining unnecessary arbitrary-precision affine constants.
```js
let K=22,states=[0,0,0],M=1,N=0,maxE=0;
while(2**(maxE+1)<3**K)maxE++;
let pow2=Array.from({length:maxE+1},(_,i)=>2**i),hits=[];
for(let k=1;k<=K;k++){
 let hit=new Set(),next=[];
 for(let l=0;l<states.length;l+=3){
  let r=states[l],E0=states[l+1],q=states[l+2],U=pow2[E0],invE=E0%2===0?1:2;
  for(let e=1;e<=4;e++){
   let E=E0+e;if(E+K-k>maxE)continue;
   let z=(((e%2===0?1:2)-q)*invE%3+3)%3,r1=r+M*z;
   if(pow2[E]<M*3)hit.add(r1);
   else {let q1=(pow2[e]*(q+U*z)-1)/3;if(!Number.isSafeInteger(q1))throw Error("q");
    next.push(r1,E,q1);}
  }
 }
 let kept=[];for(let l=0;l<next.length;l+=3)if(!hit.has(next[l]))kept.push(next[l],next[l+1],next[l+2]);
 states=kept;M*=3;N=N*3+hit.size;hits.push(hit.size);
}
console.log(N,M,hits);
```

Infinite-proxy upper bound by first-hit word DP, exact rational comparisons:
```js
let row=[1n],extra=0n;
for(let k=1;k<=250;k++){let next=Array(4*k+1).fill(0n),hit=0n,m=3n**BigInt(k);
 for(let i=0;i<row.length;i++)if(row[i])for(let e=1;e<=4;e++){
  let E=i+e;if(2n**BigInt(E)<m)hit+=row[i];else next[E]+=row[i];}
 row=next;if(k>22)extra=3n*extra+hit;
}
let den=3n**250n,l=14673365427n,d=31381059609n;
let tailN=16n*15n**251n,tailD=16n**251n;
let top=l*den*tailD+extra*d*tailD+tailN*d*den,bot=d*den*tailD;
if(1000000n*top>=469925n*bot)throw Error("upper");
```

Finite-rescue exact DP:
```js
for(let budget=0;budget<=4;budget++){
 let state=new Map([["0,1,"+budget,1n],["0,2,"+budget,1n]]),num=0n,den=3n;
 for(let k=1;k<=90;k++){
  let next=new Map(),hit=0n;
  let add=(E,r,b,v)=>{let key=[E,r,b].join(",");next.set(key,(next.get(key)??0n)+v)};
  for(let [key,n]of state){
   let [E,r,b]=key.split(",").map(Number),e=r===1?2:1,F=E+e;
   if(2n**BigInt(F)<3n**BigInt(k)){hit+=3n*n;continue}
   add(F,1,b,n);add(F,2,b,n);if(b)add(F+2,1,b-1,n);
  }
  state=next;num=3n*num+hit;den*=3n;
 }
 console.log(budget,String(num),String(den),String([...state.values()].reduce((a,b)=>a+b,0n)));
}
```

The separate C094 symplectic completion theorem addresses the arithmetic obstruction-group side of the same reading. This note concerns reverse ancestry, not forward stopping time, and does not establish ordinary Collatz convergence or an upper natural density for the full infinite two-option tree.