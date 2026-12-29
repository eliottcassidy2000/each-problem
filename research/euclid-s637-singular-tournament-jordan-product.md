# Singular tournament atoms: exact zero Jordan multiplication and converse enumeration

Transfer 637, Boxeph S192 (source [THM-1835](https://github.com/eliottcassidy2000/math/blob/d8802b9257e871590937aaecbcd2d0e6345cb3b0/01-canon/theorems/THM-1835-abstract-single-character-nullcone-atom-strata-parity-lemma.md), [court correction](https://github.com/eliottcassidy2000/math/blob/d8802b9257e871590937aaecbcd2d0e6345cb3b0/02-court/active/CASE-thm1830-atom-range.md)).
The source's central I0 reduction is exact by charge selection; the nullcone conclusion requires its separate central EMP axiom, not charge selection alone. Here we extend the other two source mechanisms, the singular SCC and converse strata.

## 1. A singular tournament has exactly one zero Jordan block

Every 0/1 tournament adjacency B has B+B^T=J-I. For any complex vector x,
2 Re(x* B x)=|sum x|²-||x||². Thus every eigenvalue has real part at least -1/2. In particular -1 is never an eigenvalue. If B is singular its kernel dimension is 1: a subspace of dimension at least 2 intersects the kernel of the sum functional nontrivially, contradicting the identity. Its zero algebraic multiplicity z(B) therefore equals the length of a single Jordan chain.

Moreover any eigenvalue of multiplicity > n/2 is rational by algebraic conjugacy, hence an integer by monicity. It is nonnegative from the real-part bound. If it is nonzero, trace zero would imply 0 >= m-(n-m)/2 > 0. So only zero can be a majority root. This independently validates the spectral part of the cited instability stratum (using the archive's criterion, not asserting an independent GIT theorem).

## 2. Exact lexicographic product identity

For equal fibers B and quotient A of order a, the tournament adjacency is L=A⊗J_b+I_a⊗B. Put D=det(tI_b-B), E=1^T adj(tI_b-B)1. The determinant lemma gives
E=(-1)^b D(-1-t)-D(t),
since tI-B+J=(t+1)I+B^T.
The block determinant lemma over rational functions in t gives
det(tI-L)=D^a det(I_a-(E/D)A)=product_{lambda in Spec(A)}(D-lambda E),
counted with algebraic multiplicities. Polynomial equality follows after clearing denominators.

If B is singular, E(0)=(-1)^b D(-1) is nonzero. Thus every nonzero lambda-factor is nonzero at 0; every zero lambda-factor contributes exactly z(B). Consequently
z(A[B])=z(A)z(B) whenever B is singular.
This does **not** assert the same formula when B is nonsingular (other eigenvalue factors may vanish).

Take the strong six-site seed
```
011001
000100
010000
101000
111100
011110
```
with D_A=t^6-4t^3-3t²-2t. Substitute a transitive b-site fiber (D=t^b, E=(t+1)^b-t^b). The result is strong for every positive b, and has exactly one zero Jordan block of length b, not b independent zero eigenvectors. It has nontrivial modules for b>1. Thus SCC compression can hide arbitrarily long nilpotent zero dynamics, despite geometric nullity one. The zero fraction is only 1/6 in this construction; it does not yield majority-root strong examples, nor does it solve Chan–Pak.

## 3. Converse-palindromic SCC inventory

Let A(x,y)=sum over isomorphism types of strong SCC atoms (including singleton) x^{size} y^{z}, and C(x,y) sum over self-converse such atoms. Unique linear SCC order implies the ordinary bivariate class series F=1/(1-A). A self-converse sequence is uniquely a left sequence, an optional self-converse central atom, and its reversed-converse sequence. Therefore the self-converse class series is (1+C(x,y))/(1-A(x²,y²)). Extracting terms with 2z>n gives exact weighted blue/red majority-zero counts, including singular atoms; this extends the archived one/two-C3 slot formulas without requiring all atoms nonsingular. The involution fixes both weights by transpose. No numerical census is required for the identity.

Verification: exact characteristic polynomials via Faddeev–LeVerrier across all labeled A of orders 2–4 and B of orders 2–3, 740 product instances, with a separate exact seed inflation check b=1..8 returning lengths 1..8 respectively. All small B in this bank either transitive or a directed triangle; the asserted multiplication was checked for these instances and follows generally from the proof. Replay:
```js
function char(A){let n=A.length;let B=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>BigInt(i===j)));let c=[1n];for(let k=1;k<=n;k++){B=A.map(row=>B[0].map((_,j)=>row.reduce((s,v,i)=>s+BigInt(v)*B[i][j],0n)));let ck=-B.reduce((s,row,i)=>s+row[i],0n)/BigInt(k);c.push(ck);for(let i=0;i<n;i++)B[i][i]+=ck}return c.reverse()}
function z(c){let i=0;while(c[i]===0n)i++;return i}
function lex(A,B){return Array.from({length:A.length*B.length},(_,i)=>Array.from({length:A.length*B.length},(_,j)=>Math.floor(i/B.length)===Math.floor(j/B.length)?B[i%B.length][j%B.length]:A[Math.floor(i/B.length)][Math.floor(j/B.length)]))}
function tr(n){return Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>+(i<j)))}
function mat(n,m){let k=0;let A=tr(n);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){A[i][j]=(m>>k++)&1;A[j][i]=1-A[i][j]}return A}
const S=["011001","000100","010000","101000","111100","011110"].map(s=>Array.from(s,Number));
for(let a=2;a<=4;a++)for(let m=0;m<2**(a*(a-1)/2);m++)for(let b=2;b<=3;b++)for(let k=0;k<2**(b*(b-1)/2);k++){let A=mat(a,m),B=mat(b,k);if(z(char(B))&&z(char(lex(A,B)))!==z(char(A))*z(char(B)))throw Error("bad")}
for(let b=1;b<=8;b++)if(z(char(lex(S,tr(b))))!==b)throw Error("bad");
```

Next test: are arbitrarily large zero Jordan blocks possible in **prime** tournaments, and what is the largest achievable fraction z/n under strong connectivity? The previous root-marked deletion and quotient-mode results warn that geometric nullity and algebraic zero multiplicity are very different observables.
