# Signed dyadic square-sum graph: exact four-edge spider, prime-pair wheel and golden spectrum

Transfer 615 / 5415, chronological index 5262, S223 (2026-11-07), frozen math revision 7aa86d85a019c1b5744e217af7c38e608234b470. [Source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session223_root_changes_and_local_factors_20261107/bridges/REPORT.md). This extends the source's lone plus/plus square-sum edge to a complete signed graph, including its prime-induced graph and finite arm spectra. It is an unconditional classification within the specified carrier, not an unrestricted prime-square-sum, Fermat or Chan–Pak proof.

## Complete graph

Let P_a=2^a+1, M_a=2^a-1 for a>=1; the vertex set is the union of numerical values, not a disjoint tagged copy. The only repeated value is P_1=M_2=3 (from 2^b-2^a=2). Join distinct vertices when their sum is an integer square. The entire graph consists of one countably infinite spider with center 1 and one extra isolated edge 7--9. For every even a>=2 the spider has exactly one length-four arm

    1 -- M_a -- P_(a+3) -- M_(a+3) -- P_a.

All arm vertices are distinct, except the common hub. The four square roots along the arm are 2^(a/2) times (1,3,4,3).

Proof exhausts signs. Two minus vertices with both exponents >=2 give sum 2 mod 4, impossible; with a=1 and b>=2 the sum is 2^b, square iff b even. Two plus vertices have only the edge P_1--P_5=3--33, as proved in S223: both exponents >=2 give 2 mod 4; otherwise writing the square as 4u^2 gives (u-1)(u+1)=2^(b-2), whose positive powers-of-two factors differing by two can only be 2 and 4 (b=5). This edge already occurs in the a=2 arm.

For unlike signs the sum is 2^a+2^b. If a=b, it is a square iff a is odd; a=1 gives 1--3 and a=3 gives 7--9, while larger odd a gives the middle edge of the arm indexed a-3. If a<b, factor 2^a(1+2^(b-a)). Its odd factor forces even a and must be an odd square t^2. Then (t-1)(t+1)=2^(b-a), forcing t=3 and b=a+3 by the same power-of-two argument. Both sign choices give the two other arm edges. These exhaustive cases account for every label. The overlap P_1=M_2 adds no new edge.

In particular the hub-containing component has no cycles, its diameter is eight, and a simple path visits at most nine vertices, regardless of how many arms are retained. The literal signed-square reflection composition on a complete arm, using roots w,3w,4w,3w, is translation by w^2: -1+9-16+9=1. On the last three edges it is x -> 2w^2-x, which exchanges the dyadic minus and plus endpoints exactly. This exhibits the 3/4 rail as a ratio of actual square-root labels, not a Collatz orbit identification.

## Prime-induced graph and index wheel

Among the arms the hub is not prime; every even-exponent M_a is composite except M_2=3, and every odd-exponent P_(a+3) is composite (divisible by 3 and >3). Thus the only possible prime-prime edge on an arm is M_(a+3)--P_a. It occurs iff both endpoints are prime. Primality of P_a forces a=2^k (the usual factorization at an odd divisor of a); primality of M_(a+3) forces a+3 prime (geometric-series factorization). Hence the prime subgraph is a matching plus isolated vertices, with one possible pair per k>=1:

    (2^(2^k)+1, 2^(2^k+3)-1).

The three observed pairs from k=1,2,4 are (5,31), (17,127), (65537,524287); k=3 fails since 2^11-1=23*89, and k=0 corresponds to the already-isolated prime 3. If there are exactly five Fermat primes, these are exactly the three edges. The converse does not follow: future Fermat primes could leave their Mersenne partners composite. Infinite edges would force infinitely many primes in *both* subfamilies.

There is a finite wheel beyond the first five Fermat indices. For k>=5, the exponent 2^k+3 is composite if any of the following congruences holds:

    k=1 mod 4   (divisor 5);
    k=2 mod 3   (divisor 7);
    k=3 mod 10  (divisor 11);
    k=10 mod 12 (divisor 13).

These follow from 2^k = -3 modulo the named prime and the period of 2 at that prime. For k>=5 each divisor is strictly smaller than the exponent. The four clauses exclude 37 of 60 residue positions, leaving only 23: 0,4,6,7,12,15,16,18,19,24,27,28,30,31,36,39,40,42,48,51,52,54,55 modulo 60. This is a necessary index mask independent of whether the Fermat endpoint is prime. It does not bound the total number of edges.

## Exact golden eigenvalues and center mode

Take the induced finite graph consisting of the hub and exactly m complete arms, m>=1, optionally the separate 7--9 edge. Its hub component has 4m+1 vertices and adjacency characteristic polynomial

    (lambda^4-3lambda^2+1)^(m-1) *
        lambda*(lambda^4-(m+3)lambda^2+2m+1).

Proof: split the arm-coordinate space into the constant arm direction and its orthogonal complement. On the complement, the sum of values at the first sites is zero so the hub decouples; each of m-1 independent arm directions has the path P4 adjacency. The constant arm direction with hub is the five-site tridiagonal matrix with off-diagonal weights sqrt(m),1,1,1; its characteristic polynomial follows by the continuant recurrence p_(j+1)=lambda*p_j-weight_j^2*p_(j-1). The factor from the separate edge, if retained, is lambda^2-1.

Thus the four exact arm eigenvalues are +/-phi and +/-1/phi with multiplicity m-1 each (phi=(1+sqrt(5))/2). The two positive center-mode squared eigenvalues are ((m+3)+/-sqrt(m^2-2m+5))/2, with one zero eigenvalue. This realizes the golden field literally in the physical square-sum graph, while the center mode changes with the number of arms. It is separate from Hadamard's [golden cubic descent obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798571626636399), which occurs in the discriminant of a marked quintic cover, not an adjacency matrix. It resembles the archived fixed-mode versus moving-carrier separation: the 4m internal coordinates compress to a four-site path repeated m-1 times and one five-site center block, with a precise 4->5 change.

## Exact replay

All 399 distinct labels from exponents 1,...,200: 79,401 unordered pairs, exactly 395 edges (including numeric duplicate handling and incomplete terminal arms). The comparison uses BigInt square root independently of the sign proof.

```js
function sqrt(n){
 if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));
 while(true){let y=(x+n/x)>>1n;if(y>=x)return x;x=y}
}
const E=200;
const V=[...new Set(Array.from({length:E},(_,i)=>[
 (1n<<BigInt(i+1))-1n,(1n<<BigInt(i+1))+1n]).flat())].sort((a,b)=>a<b?-1:1);
const actual=new Set(),expected=new Set();
function add(S,a,b){if(a!==b&&V.includes(a)&&V.includes(b))S.add(a<b?`${a}:${b}`:`${b}:${a}`)}
for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++){
 let s=V[i]+V[j],t=sqrt(s);if(t*t===s)add(actual,V[i],V[j])
}
add(expected,7n,9n);
for(let k=1;k<=E;k++){
 let a=2*k,B=1n<<BigInt(a),arm=[1n,B-1n,8n*B+1n,8n*B-1n,B+1n];
 for(let i=0;i<4;i++)add(expected,arm[i],arm[i+1])
}
if(actual.size!==expected.size||[...actual].some(x=>!expected.has(x)))throw Error("edge");
let allowed=[];
for(let k=0;k<60;k++)if(k%4!==1&&k%3!==2&&k%10!==3&&k%12!==10)allowed.push(k);
if(allowed.length!==23)throw Error("wheel");
console.log({vertices:V.length,checks:V.length*(V.length-1)/2,edges:actual.size,allowed})
```

## Archive lenses and boundary

* [THM-4851](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4851-the-prehistory-of-the-square-sum-numbers-unique-cycles-at-32-and-33-terminal-spectrum-with-the-hole-at-39.md): ordinary full intervals have a completely different Hamilton-path spectrum. Restricting to signed dyadic endpoints destroys cycles.
* [THM-4860](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4860-the-prime-square-sum-graph-is-bipartite-by-residue-mod-4-two-primes-1-mod-3-are-never-adjacent-chebyshev-bias-obstruction-to-prime-square-sum-paths-none-below-615731-and-the-25-primes-below-100-by-ogg-layer.md): primality imposes both residue and actual vertex constraints; on this signed carrier all prime edges are isolated.
* [THM-4904](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4904-root-change-word-fibers-carmichael-chamber-parity-law-sqrt-density.md): the two-run product square is multiplicative, not a square-sum edge; adjoining the minus-carrier reveals exact three/four-root arms but does not generate general Hamilton-number coverage.
