# S227: three physical blocks with exact scalar decoding and sharp hidden-word pressure

A continuation of the [set-root graft calculus and fixed-menu bound](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session227_chan_pak_constructions_20261108/multiroot/PROOF.md). 
We attain the archived O(log^3 X) distinct-value bound with a three-letter physical menu, though its unobserved order still carries a power-law number of distinct graphs. This gives exact decoding of multiplicities, not full target coverage.

## The strong boards

Use the menu of directed triangle C3, the strong four-tournament F4 (outgoing masks [8,1,3,6]), and the transitive edge TT2. Their pairs (H,Q(2)) are (3,12),(5,32),(1,4), with Q(2) the ordered two-bin cover count allowing the empty bin.

For a word W in these three letters, let B=C3=>W=>C3 be their ordinal sum with fixed triangles at both ends; its letters are nonempty vertex blocks. Graft B onto a directed edge a->c, orienting B->a and c->B. By S227, this tournament is strong and has H_final=H(B)+Q_B(2). Hence if W has k,l,j copies of the three letters respectively,

    H = 3^(k+2) 5^l + 12^(k+2) 32^l 4^j
      = 3^(k+2) [5^l + 2^(2(k+2)+5l+2j)].                    (1)

The pinning triangles ensure the following type-count assertion (the scalar identity alone needs no pins).

## Unique scalar inverse: ternary valuation, dyadic cut, quinary valuation

Modulo 3 the bracket is 2(-1)^l, never zero. Thus one reads k=v3(H)−2 exactly. Divide by 3^(k+2), giving N. Set e=floor(log2 N). The exponent in (1) is indeed e because 5^l < 2^(2(k+2)+5l+2j). Subtract 2^e and take v5 to read l. Finally j=(e−2(k+2)−5l)/2. All reads are exact integer operations; the natural consistency checks (nonnegative parameters, remaining part exactly 5^l, and even final numerator) give a complete membership test for the family.

Thus the map from triples of nonnegative integers to actual Hamilton counts is injective. In particular the archived O(log^3 X) upper bound is attained sharply, including its first constant:

    #{H<=X in this family} =
       (log X)^3 / (6 log12 log32 log4) + O((log X)^2).

Proof: H lies between 144*12^k32^l4^j and twice that quantity. The lattice-point count in the nonnegative octant of the corresponding simplex has volume (log(X/144))^3/(6 log12 log32 log4) plus O(log² X), by comparing the unit cubes at integer lattice sites with simplices enlarged or reduced by the constant sum of the three edge costs. The factor 2 affects only the error term. The leading constant is approximately .01396007.

## Exact graph multiplicities, despite the inverse

a has outdegree 1, c has indegree 1. Every vertex of B has both an in-neighbour and an out-neighbour inside B, because of the pinned strong triangle at each end (including vertices of those two triangles). Each also has one external in-neighbour and one external out-neighbour. Thus a,c are intrinsically identifiable; any isomorphism fixes them and restricts to an isomorphism of B. The ordered SCC list of B identifies every letter in W: the two pin triangles are removed, and each consecutive run of singleton components has even length and is uniquely parsed into TT2 letters. The other SCCs are C3/F4 by order. It follows that the exact number of these unrooted tournament types at count H(k,l,j) is

    F(k,l,j) = (k+l+j)!/(k! l! j!).

No other word with different multiplicities has that count, by the scalar inverse. This is a fiber count within this family, not the whole tournament atlas.

## Sharp power-law density of graph types and maximum fiber

Let x=log(X/144), costs d=(log12,log32,log4), and s the unique positive solution

    12^(-s) + 32^(-s) + 4^(-s) = 1,
    s ≈ .483265441355976.

Then the total number of physical unrooted types constructed with H<=X is Θ(X^s), and the largest single count fiber among them is Θ(X^s/log X). In particular an actual scalar inversion and an exponentially (in logarithmic height) large graph ambiguity coexist.

Proof for total types: the Bernoulli measure of a word of cost d·(k,l,j) is exactly exp(−s cost), by choosing letter probabilities p_i=exp(−s d_i). For an upper bound, partition costs into half-open bands [rδ,(r+1)δ), with δ=min_i d_i. No word in one band can be a proper prefix of another in that band. Each band is prefix-free, its probabilities sum to at most 1, and its word count is therefore ≤exp(s(r+1)δ). Sum the geometric progression up to x. For the lower bound take the prefix-free stopping frontier of first words with cost>x−log2−max d_i. Every infinite word reaches the frontier; the stopped probability sum is one. Each stopped cost is ≤x−log2, thus its graph has H<=X, and each probability ≤exp(−s(x−log2−max d_i)). This gives the reverse bound. Constants depend only on the fixed menu.

For the fiber upper bound, put t=k+l+j. The probability of the type (k,l,j) among t Bernoulli letters is F(k,l,j) exp(−s cost) ≤ C/(t+1). This follows by bounding the two successive binomial mass functions: if k<= (1+p1)t/2 use the product of the O(t^-1/2) maximum mass of Bin(t,p1) and O((t−k)^-1/2) of Bin(t−k,p2/(1−p1)); otherwise the first binomial has exponentially small Chernoff tail. For t>=x/(2 max d_i) we obtain F≤C exp(sx)/(x+1); for smaller t, cost<x/2 and the trivial probability≤1 is stronger. This proves the upper bound.

For the lower bound pick t=floor((x−C0)/(Σ p_i d_i)), then round tp_i to nonnegative integers k,l,j summing to t with bounded errors. Choose the fixed C0 to cover those rounding errors and the log2 slack. Then cost=x−O(1) and H<=X. Stirling's formula at the rounded positive vector shows the multinomial probability is Θ(1/t); equivalently log F=t entropy(p)−log t+O(1), where entropy(p)=s Σ p_i d_i. This gives F=Θ(X^s/log X), as claimed.

The scalar spectrum is only polylogarithmic, while the graph spectrum is polynomial. The interface thus has a sharp quantitative information loss, even though it perfectly recovers its full multiplicity vector. The result makes no assertion about genuinely adaptive grafts, general scalar coverage, or arbitrary rerooted contexts.

## Replay

The following exact inverse census covers all 9260 nonempty triples with k,l,j in [0,20] (for pinning triangles, the empty word also causes no issue).

```js
let seen=new Set(),num=0;
for(let k=0;k<=20;k++)for(let l=0;l<=20;l++)for(let j=0;j<=20;j++){
 if(k+l+j===0)continue;
 let H=3n**BigInt(k+2)*5n**BigInt(l)+12n**BigInt(k+2)*32n**BigInt(l)*4n**BigInt(j);
 let rem=H,kk=0;
 while(rem%3n===0n){kk++;rem/=3n}
 let e=rem.toString(2).length-1,low=rem-(1n<<BigInt(e));
 let ll=0;while(low>1n&&low%5n===0n){low/=5n;ll++}
 let jj=(e-2*kk-5*ll)/2;
 if(kk!==k+2||ll!==l||jj!==j||low!==1n||seen.has(H.toString()))throw Error("bad");
 seen.add(H.toString());num++;
}
if(num!==9260)throw Error("universe");
```

## Archive lenses and new questions

- [S90cn telescope prime-count experiment](https://github.com/eliottcassidy2000/math/commit/84cb6c678f046ca9b61ede6c3fc322cdfd2f7756) organizes by dyadic height. Its proposed Lucas-prime anomaly is not a theorem; here dyadic height gives a literal high-bit separator and all prime valuations used in the inverse are exact.
- [Mac-mini S67 hexagonal covering-min](https://github.com/eliottcassidy2000/math/commit/a6369550857de08fcd04d786a7e9d10fd808ef71) separates a finite triangular total from a limiting Dedekind/regularization picture. The height-pressure calculation similarly begins with a literal finite lattice sum, then takes its asymptotic; the observed matching exponents do not imply a shared proof of LRC.
- [S199 LRC completion audit](https://github.com/eliottcassidy2000/math/commit/b7468500242a063d642b9423eb39f2c9d5b268f9) isolates a final missing analytic gate even after all finite interfaces are checked. Here the scalar decoder and exact multiplicity capacity are closed, but a sufficiently diverse physical alphabet is still the missing coverage gate.
- [Abel's one-evaluation seed-profile theorem](https://github.com/eliottcassidy2000/each-problem/commit/bae109ab41089200ca24c2560f1c95a839fb29ff) uses a CRT-selected algebraic evaluation; our three-letter alphabet needs only ONE actual Hamilton count, no externally specified evaluation. It recovers the commutative word, not its physical ordering. Can one find four genuinely independent physical block letters and still retain a single scalar decoder?

No Chan–Pak resolution. No numerical coincidence is used as evidence.
