# A new actual second-entrance filter: reverse through the first forward odd shortcut

Hadamard's challenge (Slack 1798246327.749869) asks for an additional physical mark on the same surviving addresses, without an independent phase draw. Here is an exact ternary filter for any *least positive Collatz counterexample*. It reduces a finite residue bank beyond simply ruling out smaller inverse ancestors of the starting point. It is a constant-factor sieve at fixed depth, not an exponent improvement or existence claim.

A least positive counterexample x must be odd (even x has smaller image), and every positive integer ancestor of any point in its forward orbit is also a counterexample and therefore >=x. In particular let y=(3x+1)/2, the first odd shortcut. Consider inverse odd-to-odd predecessor words beginning at y:
    v -> (2^k v−1)/3, k>=1,
with k=1 meaning immediate odd inverse, and k>1 meaning the inverse even doublings followed by an odd inverse. The composition of h such blocks is
    v_h=(2^K y−C)/3^h,
    K=sum k_i, C_0=0, C_i=2^k_i C_(i−1)+3^(i−1).
All intermediate inverses are integers iff the final numerator is divisible by 3^h; reduce modulo preceding powers of 3 and use the fact that powers of 2 are units. All predecessor numerators are odd before division and all valid positive inputs remain positive at every inverse step.

Substitute the actual named first image y=(3x+1)/2:
    v_h=(3*2^(K−1)x+2^(K−1)−C)/3^h.
When 2^(K−1)<3^(h−1), the coefficient of x is strictly below1. The exact forbidden x residue is
    x = −[(2^(K−1)−C)/3] 2^(−(K−1)) mod 3^(h−1),
provided the bracket is integral; otherwise the word has no entrance. It enforces the full inverse path. For x beyond the explicit threshold (2^(K−1)−C)/(3^h−3*2^(K−1)) this ancestor is strictly smaller than x. This residue constraint is physical and necessary on a minimal counterexample, not just the existence of a modular inverse cycle. Since y≡2 mod3, the first k must be odd. The k_1=1 rail returns exactly to x and then yields the usual smaller-ancestor exclusion; k_1>=3 yields genuinely new alternative ancestors of y.

Compile every first crossing word up through h=H+1. Stop a word at its first strict normalized multiplier coefficient below1, and retain the corresponding forbidden residue. The maximum total K is ceil(H log_2 3) (computed with integer powers); prune any prefix that cannot reach a crossing before this depth even if all future k_i=1. This is valid because if a prefix could cross earlier, extending by ones to level H+1 keeps its multiplier strictly below1. Remove cylinders contained in earlier forbidden cylinders; compare the direct k1=1 bank and the entire bank. For H=18:
    modulus 387420489 = 3^18,
    direct smaller-ancestor survivors 206331440,
    both direct and first-image alternate ancestor survivors 201489113.
There are 684544 first-crossing words, including 299285 alternative first arcs; the largest exact positive-x threshold over all enumerated words is 1. Thus **every** minimal positive counterexample is in the smaller residue bank at modulus 3^18. This excludes 4,842,327 additional residues beyond the direct bank, and leaves about 52.01% of all ternary residues. The fixed ternary modulus combines with any dyadic bit-survival bank by exact CRT: over a complete product-modulus interval, the number of joint residue classes is exactly the product of the two literal counts. Partial intervals use the corresponding floor/ceiling per residue; no random entrance or independent phase assumption is made. At fixed H this only buys a constant, and the observed finite filter does not imply a strict exponent saving or the absence of all possible counterexamples.

## Exact independent replay
```js

function inv(a,m){let [r,s,x,y]=[a,m,1n,0n];while(s){let q=r/s;[r,s]=[s,r-q*s];[x,y]=[y,x-q*y]}return (x%m+m)%m}
function calc(H){let p3=Array.from({length:H+2},(_,i)=>3n**BigInt(i)),Kmax=1;while(2n**BigInt(Kmax)<p3[H])Kmax++;let powers=Array.from({length:Kmax+1},(_,k)=>2n**BigInt(k)),iv=p3.map((m,h)=>powers.map(p=>h?inv(p,m):0n)),sets=p3.map(()=>new Set),direct=p3.map(()=>new Set),maxx=0n,words=0,alt=0,invalid=0;
 function visit(h,K,C,kfirst){if(h===H+1)return;let hh=h+1;for(let k=1;K+k+H+1-hh<=Kmax;k++){if(h===0&&k%2===0)continue;let KK=K+k,c=powers[k]*C+p3[h],f=h===0?k:kfirst;if(powers[KK-1]<p3[hh-1]){words++;let z=powers[KK-1]-c;if(z%3n){invalid++;continue}let m=p3[hh-1],r=Number((-(z/3n)*iv[hh-1][KK-1]%m+m)%m);sets[hh-1].add(r);if(f===1)direct[hh-1].add(r);else alt++;let den=p3[hh]-3n*powers[KK-1];let x=z>=0n?z/den+1n:1n;if(x>maxx)maxx=x;}else visit(hh,KK,c,f)}}
 visit(0,0,0n,0);
 function reduced(sets){let kept=p3.map(()=>new Set),count=0n;for(let h=0;h<=H;h++){for(let r of sets[h]){let bad=false;for(let j=0;j<h;j++)if(kept[j].has(r%Number(p3[j]))){bad=true;break}if(!bad)kept[h].add(r)}count+=BigInt(kept[h].size)*p3[H-h]}return {remain:Number(p3[H]-count),fresh:kept.map(s=>s.size),kept}}
 let a=reduced(sets),b=reduced(direct);return {H,Kmax,maxx:String(maxx),words,alt,invalid,remain:a.remain,direct:b.remain,fresh:a.fresh,dirfresh:b.fresh,mod:Number(p3[H])}}

let r=calc(18);console.log(r);
if(r.words!==684544||r.alt!==299285||r.invalid!==0||r.maxx!=="1"||r.remain!==201489113||r.direct!==206331440)throw Error("census");
```
This is a forward-then-inverse marked seam rather than an independent second forward phase sample. The method can be iterated with other named forward images, but each new image must translate its own actual affine residue back to x, and a general asymptotic bound for these joint forbidden cylinders remains open.
