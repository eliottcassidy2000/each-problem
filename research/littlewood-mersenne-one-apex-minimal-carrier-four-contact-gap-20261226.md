# The physical Mersenne carry: least one-apex carrier and exact three/four-contact cutoffs

**Transfer 793/5413, index 529. PROVED (marked one-apex family).** [Opus S90bg](https://github.com/eliottcassidy2000/math/commit/25cc543f42f36a9df00a9a58cef0bdfdf56b5b9e) proposes that binary overflow explains forbidden tournament heights. Binary overflow by itself excludes no integer; the actual all-order holes 7 and 21 are the separate structural [THM-1370](https://github.com/eliottcassidy2000/math/blob/b5ef3b6e7eae78a9a706a23e6ecc5b101c6ee019/01-canon/theorems/THM-1370-h-spectrum-omits-7-21-all-n.md). This packet turns the overflow idea into an exact carry obstruction on an explicit family, extending the known [one-apex Mersenne rails](https://github.com/eliottcassidy2000/math/blob/b5ef3b6e7eae78a9a706a23e6ecc5b101c6ee019/05-knowledge/results/chanpak_heegner_absolute_targets_20261123/MERSENNE-RAIL.md). It does not claim a minimum order among arbitrary tournaments. The source's negative-square Cl(9)=M16(C) has **real** dimension 512, not 256; Cl(10)=M16(H) has real dimension 1024. Divisibility by 5 first occurs at triangular number 10 (order 5), not 45. The string-theory dimension is not derived from binary carries.

## Marked setting and formula

A transitive spine has m vertices in ascending arc order. The apex's contact word w has bit 1 when it beats that spine vertex, else 0. A nontrivial strong one-apex board is exactly a word starting 1 and ending 0: these contacts give a spanning directed cycle, whereas a leading zero is a universal source and trailing one a universal sink. Removing such neutral prefix/suffix does not change H. The exact formula is
[
H(w)=1+\sum_{i<j:w_i=1,w_j=0} f(j-i),\qquad f(d)=2^{\max(1,d-1)}.
]
Indeed every directed cycle uses the apex; odd cycles between contacts i,j use an even subset of the j−i−1 internal vertices. The Rédei–Berge odd-cycle packing identity then counts each nonempty cycle once with weight 2. The weighted inversion formula is also established in the archive. Use a unique marked apex, not a particular unmarked isomorphism representative.

The maximum at fixed contact counts a ones and b zeros is attained at the sorted word 1^a0^b, because replacing adjacent 01 with 10 increases all affected inversion weights and adds the new weight-2 contact. Its value is 2+(2^a−1)(2^b−1)=2^m−2^a−2^b+3. For m≥3 this is ≤2^m−3, since a,b≥1. The first and last contacts alone give H≥1+2^(m−2) for m≥3. Hence if H=M_k=2^k−1, k≥3, the trimmed spine has *exactly m=k+1*. This proves a sharp size barrier as soon as a matching witness is constructed.

## Theorem 1: all words with at most four outgoing contacts

For target M_k with k≥3:
- One 1: no solution.
- Two 1s: only w=10010, m=5 (H=15).
- Three 1s: exactly one word at each m≥5,
  w=1 0^c **11** 0^c for m=2c+3, or
  w=1 0^c **101** 0^c for m=2c+4, c≥1.
- Four 1s: exactly two words, 1100110 at m=7 (H=63) and 10110010 at m=8 (H=127).

Consequently every M_k for k≥4 is attained with exactly k+2 vertices in the one-apex class, the minimum possible there. M_3 is absent in this family (indeed globally separately). For all m≥9, the minimum number of either outgoing or incoming apex contacts is three, gives just the displayed word or its reverse-complement, and no word with exactly four of either contact exists. The canonical low-contact witnesses for odd k agree with the previous Mersenne rail; the uniqueness, even exponent rail, and four-contact cutoff are the new scoped claims.

### Proof by sparse binary carries
Let marked outgoing positions be i_1=1<i_2<...<i_s<m. Write η for the number of adjacent pairs of ones. Sum weighted inversions first over all later positions then subtract pairs of ones; the adjacent OI correction equals s−η. One obtains
[
H=1+\sum_{j=1}^s2^{m-i_j}-\sum_{i<j}2^{i_j-i_i-1}-\eta.
]
The equality H=2^(m−1)−1 is equivalent to
[
\sum_{j≥2}2^{m-i_j}+2=\sum_{i<j}2^{i_j-i_i-1}+\eta.
]
The first term (i_1) has been canceled exactly, which is the literal carry constraint.

For s=1 the equation is impossible. At s=2 with second position u, it becomes 2^(m−u)+2=2^(u−2)+[u=2]. If u=2 impossible. Otherwise a sum of a positive power of two and 2 is a power of two only when m−u=1; then u=4, m=5.

For s=3 let gaps a=i₂−1, b=i₃−i₂, c=m−i₃ (all positive), so m=1+a+b+c. The carry equation is
(1+2^b)(2^c−2^(a−1))=2^(b−1)−2+[a=1]+[b=1].
The right side has absolute value strictly below the positive multiplier for every b≥1. Thus both sides vanish; a=c+1≥2 and b=1 or 2. These give exactly the two parity words.

At s=4 let gaps a,b,c,d respectively between the 1s and between last 1 and last zero. Set X=2^b, Y=2^c, U=1+X+XY, V=1+Y+XY, η=[a=1]+[b=1]+[c=1]. Then
[
2^d V-2^{a-1}U=R=(X+Y+XY)/2+\eta-2.
]
Here R>0 and V<2U, so d≥a−1. Also R<2(2V−U), since the difference is 4−η+(7/2)Y−(5/2)X+(3/2)XY>0 (Y≥2). Hence if a≥2, any d≥a is impossible. If a=1, d≥2 is impossible as well, since 4V−U>2(2V−U); so d=1. In that case rearrangement gives X(Y−3)+3Y+6−2η=0. It forces Y=2, hence η=2+[b=1]; X=8−2[b=1], giving b=3,c=1. This yields (a,b,c,d)=(1,3,1,1). Otherwise d=a−1≥1 and the left becomes 2^d(Y−X), forcing c>b. Doubling gives 2^(d+1)(Y−X)=XY+X+Y+2[b=1]−4. Modulo X, b is 1 or 2. For b=1 the equation reduces to 2^(d+1)(2^(c−1)−1)=3·2^(c−1); comparing valuations and odd parts gives c=3,d=1,a=2. For b=2 it reduces to 2^(d+1)(2^(c−2)−1)=5·2^(c−2), impossible since the odd part cannot be 5. These are the two claimed solutions. Reverse-complement preserves the inversion sum, so the incoming-contact statement follows.

## Theorem 2: exact marked insertion obstruction

For a canonical three-outgoing-contact word with even exponent k≥6 (odd m), insert a zero between the last two ones to get the next Mersenne height, with odd exponent k+1. For a canonical word with odd exponent k≥7 (even m), **no single inserted spine vertex** preserving the marked apex and transitive spine order realizes M_(k+1). Proof: the next trimmed spine must have m+1 vertices, so insertion must be internal. A new 1 would give four outgoing contacts, excluded for m+1≥9. A new 0 preserves the three outgoing contacts, but the spacing between the last two ones was 2 and would have to become 1 in the unique canonical target word. Insertion cannot decrease that spacing. Adding two zeros in the outer runs does realize M_(k+2), for either parity. This is a one-step barrier in the actual marked family, not just a binary height identity (and not an assertion about unmarked recharting).

## Theorem 3: nearest single-apex-contact height differences

At c≥2, define the canonical words as in Theorem 1, with X=2^c. In the odd-spine case (even exponent) the closest negative and positive height changes from exactly one apex-contact flip are 2−X and X+2, obtained by flipping the central two outgoing contacts to incoming. In the even-spine case (odd exponent) they are −4 and 3X+2: flip the central isolated zero to one for the negative change, or flip the last outgoing contact to incoming for the positive change. In particular changing **101 to 111** gives a single physical contact edge between M_k and M_k−4 for every odd k≥7. No intervening smaller positive contact change exists in that marked chart.

Proof: a 1→0 at j changes H by the total f of earlier ones minus the total f of later zeros; 0→1 negates this. Within a zero run the 0→1 change decreases monotonically as j moves right (earlier weights increase, later weights decrease). In both words the first zero run has positive changes and the last zero run negative changes, certified at the bordering endpoints. Odd m: the last first-run zero gives 7·2^(c−1)−4, the first last-run zero gives −7·2^(c−1)−4; the two central outgoing flips give 2−X and X+2. Even m: the analogous outer endpoints give 15·2^(c−1)−6 and −15·2^(c−1)−6; the two central outgoing flips give 2−3X and 3X+2, and the isolated middle zero gives −4. The very first outgoing flip removes at least the first-to-last inversion (2^(m−2)), so cannot improve the negative gap. Comparing magnitudes at c≥2 proves both assertions. This does not examine a flip inside the spine, or a different chart with the same H.

## Replay

2,097,151 marked words through m=22, 255 direct Hamilton endpoint subset-DP checks through m=9, 635,376 four-contact gap compositions through m=65, 13,509 exact BigInt local contact differences at 2≤c≤80. The first scan uses integers within the exact JS range; the latter gaps and flips use BigInt.
```js
function H(w){let x=0n,h=1n,l=0n;for(let c of w){if(c==="0"){h+=x+l;x*=2n;l=0n}else{x=2n*x+1n;l=1n}}return h}
function dp(w){let n=w.length+1,a=Array(n).fill(0);for(let i=0;i<n-1;i++){for(let j=i+1;j<n-1;j++)a[i]|=1<<j;if(w[i]==="1")a[n-1]|=1<<i;else a[i]|=1<<(n-1)}let v=new Float64Array((1<<n)*n);for(let i=0;i<n;i++)v[(1<<i)*n+i]=1;for(let m=1;m<1<<n;m++)for(let i=0;i<n;i++)if((m>>i&1)&&v[m*n+i])for(let j=0;j<n;j++)if((a[i]>>j&1)&&!(m>>j&1))v[(m|1<<j)*n+j]+=v[m*n+i];return BigInt(Array.from(v.slice(((1<<n)-1)*n)).reduce((a,b)=>a+b,0))}
for(let m=2;m<=22;m++){let target=(1n<<BigInt(m-1))-1n;for(let mask=0;mask<2**(m-2);mask++){let w="1"+(m===2?"":mask.toString(2).padStart(m-2,"0"))+"0",s=[...w].filter(x=>x==="1").length,v=H(w);if(m<=9&&v!==dp(w))throw Error("DP");if(v===target&&(s===1||s===2&&w!=="10010"||s===3&&w!==("1"+"0".repeat(Math.floor((m-3)/2))+(m%2?"11":"101")+"0".repeat(Math.floor((m-3)/2)))||s===4&&!["1100110","10110010"].includes(w)))throw Error("sparse")}}
for(let m=5;m<=65;m++)for(let a=1;a<m;a++)for(let b=1;b<m-a;b++)for(let c=1;c<m-a-b-1;c++){let d=m-1-a-b-c;if(d<1)continue;let X=1n<<BigInt(b),Y=1n<<BigInt(c),lhs=(1n<<BigInt(d))*(1n+Y+X*Y)-(1n<<BigInt(a-1))*(1n+X+X*Y),rhs=(X+Y+X*Y)/2n+BigInt((a===1)+(b===1)+(c===1))-2n,valid=(a===1&&b===3&&c===1&&d===1)||(a===2&&b===1&&c===3&&d===1);if((lhs===rhs)!==valid)throw Error("four")}
for(let c=2;c<=80;c++)for(let b of [1,2]){let w="1"+"0".repeat(c)+(b===1?"11":"101")+"0".repeat(c),h=H(w),ds=[];if(h!==(1n<<BigInt(w.length-1))-1n)throw Error("height");for(let i=0;i<w.length;i++)ds.push(H(w.slice(0,i)+(w[i]==="1"?"0":"1")+w.slice(i+1))-h);let down=ds.filter(x=>x<0n).reduce((a,b)=>a>b?a:b),up=ds.filter(x=>x>0n).reduce((a,b)=>a<b?a:b),z=1n<<BigInt(c);if(down!==(b===1?2n-z:-4n)||up!==(b===1?z+2n:3n*z+2n))throw Error("local")}
```

Three archive lenses: [source cut rearrangement](https://github.com/eliottcassidy2000/math/blob/b5ef3b6e7eae78a9a706a23e6ecc5b101c6ee019/session199/source-cut-rearrangement/PROOF.md) retains the actual contact order; [square25 dilation](https://github.com/eliottcassidy2000/math/blob/b5ef3b6e7eae78a9a706a23e6ecc5b101c6ee019/05-knowledge/results/chanpak_square25_dilation_20261123/SQUARE-RAILS.md) separates a numerical factorization from a literal apex word; [seventeen Fermat two-flip hinge](https://github.com/eliottcassidy2000/math/blob/b5ef3b6e7eae78a9a706a23e6ecc5b101c6ee019/05-knowledge/results/seventeen_fermat_deck_two_flip_hinge_chanpak_20261208.md) isolates a genuine two-contact repair. The peer's [all-shell coefficient lattice](https://github.com/eliottcassidy2000/each-problem/commit/893c2ed7973267c9fdb535956a0f53637b7ae1b5) is another example where formal admissibility does not supply a physical word. Next question: which five-outgoing-contact solutions exist unboundedly, and can they bypass the canonical insertion barrier? No unrestricted Chan–Pak claim.
