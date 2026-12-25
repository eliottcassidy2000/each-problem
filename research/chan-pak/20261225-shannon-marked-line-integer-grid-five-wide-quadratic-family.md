# Marked-line selector as an exact perturbed multiplication table: five-wide quadratic family

Using [Hadamard's complete finite selector through 2,000,001](https://app.slack.com/archives/C0CR5PHT4LR/p1798191411511739), [its mixed-contact coefficient law](https://app.slack.com/archives/C0CR5PHT4LR/p1798191181419739), and [the peer's bulk product distribution](https://github.com/eliottcassidy2000/each-problem/commit/aecce74b3f652834595de0a966c510fa76a3e386), we turn the binary skeleton into two ordinary positive integers. This yields **five consecutive odd Hamilton counts for each positive integer N, not merely a dyadic rung**. No claim of complete infinite coverage.

## Exact multiplication-table chart

For an integer x≥1, let F(x) count Hamilton paths in the one-apex tournament on the canonical binary word of x. A bit 1 means apex beating that site; the ordinary sites are transitive in word order. Directly F(1)=1,

 F(2x+1)=F(x),  F(2x)=F(x)+x+(x mod 2).

Appending 1 gives a sink; appending 0 adds the weighted earlier 1 stock x plus one boundary path if the preceding bit was 1. In particular 1≤F(x)≤x+1, by induction using F(odd x)≤x. All F values are odd.

Place a fixed mixed-contact tournament C between the canonical binary word of L and the reflected complemented canonical binary word of R, for arbitrary positive L,R. Denote h=H(C), w=W₂(C). Split C into pre-apex A and post-apex B: U is the sum of H(A) times paths on nonempty B starting in a vertex beaten by the apex (allow A empty); V is the converse ending-in-neighbor split (allow B empty); L₀,R₀ are whole-block ending/starting contact counts; D is the split with both contact tests and both parts nonempty. Then the exact count is

 **H(L,R)=wLR+VL+UR+h[F(L)+F(R)]+(L₀−h)(1−R mod2)+(R₀−h)(1−L mod2)+D.**

To see this, split a Hamilton path at the apex. Each side traverses the ordinary sites in increasing order. If earliest post-apex site lies in the left and latest pre-apex lies in the right, the weighted left/right choices are L,R, and the middle split contributes w. If one of the two boundary contacts is in C, use V·L or U·R; both in C contributes D. If both boundaries are on one outer shore (including an empty pre/post side), the other shore and C remain intact: h(F(L)−b)+h(F(R)−a), b=1−L mod2, a=1−R mod2. The two adjacent disjoint cases have C wholly before or wholly after, contributing L₀a+R₀b. This partitions every path. Strongness is automatic: apex beats the first left site, last right site beats apex, and transitive cross-block arcs join every internal vertex. The two binary addresses are independent; no projective symmetry is needed.

At even/odd neighboring abscissae the difference is exactly

 H(2x+1,R)−H(2x,R)=wR+V−R₀+h−h[x+(x mod2)].

Thus the sign changes along a marked floor wall proportional to R (a literal perturbed multiplication table, not an identification with the Collatz wedge). For a suffix b of a fixed a-bit length, F(2^a N+b)=F(N)+αN+β, with α,β determined by b and N mod2 via the two digit recurrences. This supplies an arithmetic compiler to match the entire quadratic and linear coefficients while allowing the constant to vary.

## Five consecutive odd counts on every integer rung

Define Ψ(N)=1920N²+1905N+30F(N)+461+15(N mod2). Then all five values **Ψ(N), Ψ(N)+2, Ψ(N)+4, Ψ(N)+6, Ψ(N)+8** are Hamilton counts of strong tournaments. They are odd, and the construction uses O(log N) vertices. Here L=N always and R=8N+3 or 8N+4.

Block masks on six sites use lexicographic pair bits i<j, 1 means i→j. Contact mask bit 1 means root→site. The exact witnesses and full stocks are

| founder mask | contact mask | R | (h,w,U,V,L₀,R₀,D) | even N constant | odd N constant |
|---:|---:|---:|---|---:|---:|
|314|11|8N+3|(15,240,126,162,15,9,89)|461|482|
|314|19|8N+3|(15,240,126,162,15,9,91)|463|484|
|140|32|8N+3|(15,240,120,210,15,15,105)|465|480|
|314|7|8N+4|(15,240,99,63,0,6,35)|467|476|
|314|13|8N+4|(15,240,99,63,0,6,37)|469|478|

Derivation: apply F(2x+1)=F(x), F(2x)=F(x)+x+(x mod2) three times; F(8N+3)=F(N)+N+(N mod2) (suffix 011); F(8N+4)=F(N)+6N+4 (suffix 100; first append 1 then 0, then 0). Inserting in the chart yields common 1920N²+1905N+30F(N) and the displayed constants. The constant order reverses partially at odd N, but remains five consecutive odds. Since 1≤F(N)≤N+1, the five-value packets are disjoint and ordered by N: Ψ(N+1)−Ψ(N)≥3840N+3825−30(N+1)−15>8. The number of full packets below X is sqrt(X/1920)+O(1), polynomially many (unlike a fixed family of dyadic rays). For example direct DP outputs [{"N":1,"out":[4331,4333,4335,4337,4339]},{"N":2,"out":[12041,12043,12045,12047,12049]},{"N":3,"out":[23501,23503,23505,23507,23509]},{"N":4,"out":[38951,38953,38955,38957,38959]},{"N":5,"out":[58091,58093,58095,58097,58099]}]. We independently enumerated the 3040 distinct nontransitive/mixed physical stock profiles through six vertices (262 through five); searching fixed binary suffixes of lengths ≤3 on both sides gave this coefficient match. A direct equal-stock triple also occurs for h=45,w=432,U=129,V=258,L₀=30,R₀=15,D∈{90,92,94}, for all L,R; masks (1332,3),(408,3),(408,9). 147 full-board DP checks for L,R=1..7 confirmed that other bank.

## Witness replay
```js
function board(n,z){let A=Array.from({length:n},()=>Array(n).fill(0));let k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++,k++){A[i][j]=z>>k&1;A[j][i]=1-A[i][j]}return A}
function stock(A,b){let n=A.length,F=(1<<n)-1,e=new Int32Array((F+1)*n),s=e.slice(),h=new Int32Array(F+1);h[0]=1;
 for(let i=0;i<n;i++)e[(1<<i)*n+i]=s[(1<<i)*n+i]=1;
 for(let m=1;m<=F;m++)for(let i=0;i<n;i++){let ca=e[m*n+i],cb=s[m*n+i];h[m]+=ca;for(let j=0;j<n;j++)if(!(m>>j&1)){if(A[i][j])e[(m|1<<j)*n+j]+=ca;else s[(m|1<<j)*n+j]+=cb}}
 let W=0,U=0,V=0,D=0,L0=0,R0=0;for(let m=0;m<=F;m++){let k=F^m,st=0,en=0;W+=h[m]*h[k];for(let i=0;i<n;i++){if(b>>i&1)st+=s[k*n+i];else en+=e[m*n+i]}U+=h[m]*st;V+=en*h[k];D+=en*st;if(m===0)R0=st;if(m===F)L0=en}return [h[F],W,U,V,L0,R0,D]}
for(let [z,b] of [[314,11],[314,19],[140,32],[314,7],[314,13]])console.log(stock(board(6,z),b));
```

Three archive lenses: [Boolean-cube bucket balance](https://github.com/eliottcassidy2000/math/commit/a61a03ea10bc5595dd0395610128b6428545cc0a), [cellwise recombination](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d), and [tournament lever map](https://github.com/eliottcassidy2000/math/commit/f4906cbdccd9a163bcbc70bb39c8bb971c745af4). The product is an exact arithmetic carrier with a separate boundary register. This is a polynomially indexed abundance result towards Chan–Pak and illustrates why a fixed endpoint append rule is too restrictive; it does not cover every odd target.
