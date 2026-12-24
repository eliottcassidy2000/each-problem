# S281 extension (Hadamard pass 212): a SINGLE bilateral count recovers all seven rooted-fusion coordinates

**Theorem.** Given a public X≥1, choose two genuine pointed tournaments L_X,R_X, independent of the unknown source T. For every nontrivial pointed tournament whose seven rooted-fusion coordinates (H,h,Q,U,V,d,e) have absolute values ≤X, the single physical experiment H(L_X*T*R_X) recovers all seven exactly. The contexts add O(log X) vertices in total. Thus the seven small experiments of S281 become ONE scale-calibrated experiment, at the price of longer contexts. This is complete for the same-root fusion language, not for rerooting or arbitrary graph isomorphism; it does not solve Chan–Pak.

Source: [S281 context-complete observation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session281_chanpak_20261112/SYNTHESIS.md), [S264 fusion law](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session264_constructive_20261111/fusion/PROOF.md), and the previous pass S280's one-count moving-root carry. Here the carrier is DIFFERENT: it has seven nontrivial coordinates, so the three-coordinate formula alone does not suffice.

## 1. Build two coprime signed selectors

Use the inherited fusion matrix for nontrivial inputs

    M(T)=[h,U−h,d−h,H−h; 0,Q,0,V−h; 0,0,0,e−h; 0,0,0,h].

Let k≥1 and D_k be the one-apex tournament on a transitive spine of k+1 vertices with root i beating only the first. It has H(D_k)=K=2^k+1, U(D_k)=K, d(D_k)=1, V(D_k)=2K−3, where these U,d,V are taken at i. Add a new root z beating only i; all spine vertices beat z. Call the result J_k.

Its deletion count h_J=K, unsigned incoming/start mass U_J=K+U(D_k)=2K, and signed start mass d_J=K−d(D_k)=K−1. The odd-cycle packing formula gives H_J=2K−1: cycles not through z are exactly D_k's packings; cycles through z must pass i and the first spine vertex, then an even number of other spine vertices. There are 2^(k−1) such cycles, and the complement is transitive, so the additional count is 2^k.

The deletion two-cover count is

    D = Q(D_k)=4·2^k+2·3^k−2.

Indeed the empty-cycle packing contributes 2^(k+2); a cycle inside D_k uses i, the first spine vertex, and an odd number a of other spine vertices. Its cover contribution is 4·2^(k−a). Summing binom(k,a) for odd a gives 2(3^k−1). No two cycles can be vertex disjoint in this deletion graph. The endpoint identity from S281 gives V_J=Q(D_k)−V(D_k)=D−2K+3, because the only vertex not beating z is i.

Choose k even, with 2^k>2X and least even k doing so. Put K'=2^(k+1)+1=2K−1, E=4·2^(k+1)+2·3^(k+1)−2, α=2^(k−1), β=2^k, q=2K−3, s=2K'−3. Then gcd(K,K')=1. Also

    D=2q+2·3^k,   gcd(q,D)=gcd(q,3^k)=1,

since k even implies q=2^(k+1)−1 not divisible by3. This exact odd-prime condition makes the interior h leg readable; coprimality of K,K' makes the two signed legs readable.

## 2. Prepend a unit context to each selector; placement matters

Let B=2^j with j≥1. Let C_P be the transitive-deletion one-apex context of binary word P=KB=2^(j+k)+2^j. This word is active (starts1, ends0). Its carrier has h=1, H=g(P)=P−α+1, U=P+1 and d=1. The g identity follows from the two-one recurrence in S280: j initial halvings, one odd step, and the remaining power of2. Form the LEFT context C_P*J_k, not J_k*C_P. The latter would erase the signed register by multiplication through k=0 (the parity two-cover coordinate); order is essential.

Write l=1+BD. By the physical matrix multiplication its first row has

    h_L=K, U_L−K=K l, d_L−K=−1,
    H_L−K=K λ−1,   λ−l=−Bq−α.

Indeed U_L−K=(U_P−1)D+(U_J−K)=KBD+K;
d_L−K=d_J−K=−1; and H_L−K=K(g(P)−1)+P(V_J−K)+(K−1). Substituting V_J−K=D−3K+3 yields the stated λ−l.

Similarly construct a left context for k+1 and a second power C=2^m, then reverse all its arcs to obtain the RIGHT context. Its last column has h_R=K', V_R−K'=K' r, e_R−K'=−1, H_R−K'=K' μ−1, with r=1+CE and μ−r=−Cs−β. Both are actual pointed tournaments, and the chosen contexts depend only on X.

## 3. One count, two CRT sidecars, four balanced-radix digits

Since k(T)=0 for nontrivial T, multiplication gives

    N=H(L*T*R)
     = KK'[H+lV+rU+lrQ+(λ−l+μ−r)h] − K'e − Kd.

The unit constant shifts −1 in both context corners precisely cancel the signed h cross-terms. Expanding the bracket gives

    F=f0+B f1+C f2+BC f3,
    f0=H+V+U+Q−(α+β)h,
    f1=D(V+Q)−q h,
    f2=E(U+Q)−s h,
    f3=D E Q.

Choose a power R of 2 satisfying

    R>2X(4+α+β+2D+q+2E+s+DE),

and use B=R, C=R². Then |f_i|<R/2. This is an exact signed base-R expansion, not an approximate scale argument. Since K,K'>2X and coprime, modular inverses give unique centered readings

    e = centered(−N (K')^(−1) mod K)
    d = centered(−N K^(−1) mod K').

Recover F=(N+K'e+Kd)/(KK'). Three balanced radix remainders and exact divisions give f0,f1,f2; the remaining quotient is f3. Now

    Q=f3/(DE),
    h=−f1 q^(−1) mod D,    (canonical 0..D−1; actual 1≤h≤X<D)
    V=(f1+q h)/D−Q,
    U=(f2+s h)/E−Q,
    H=f0−V−U−Q+(α+β)h.

The two scales therefore recover every coordinate. Integrality and supplied scale are part of the acceptance checks. A formal packet does NOT certify existence of a tournament; for actual input the reconstruction is exact. The singleton (k(T)=1) is outside the theorem; its observation can be calculated separately from its known identity carrier. Indeed adding its extra term 1 to the above formal expression reads unsigned all-ones but changed signed legs, and cannot be confused with a nontrivial carrier where Q≥2h.

**Size budget.** k=O(log X), D,E≤O(3^k), log₂R=O(log X). Both unit contexts have spine lengths j+k+1 and 2j+k+2; the selector additions cost k+2 and k+3 vertices. All four total additions are O(log X), independent of source order. No claim of optimality for this seven-coordinate probe.

## 4. Direct checks and matrix replay

Independent literal subset-DP counts of J_k for k=1..8 (orders4..11) all match the explicit selector laws:
```json
[
  {
    "k": 1,
    "carrier": [
      "5",
      "3",
      "12",
      "6",
      "9",
      "2",
      "1"
    ]
  },
  {
    "k": 2,
    "carrier": [
      "9",
      "5",
      "32",
      "10",
      "25",
      "4",
      "1"
    ]
  },
  {
    "k": 3,
    "carrier": [
      "17",
      "9",
      "84",
      "18",
      "69",
      "8",
      "1"
    ]
  },
  {
    "k": 4,
    "carrier": [
      "33",
      "17",
      "224",
      "34",
      "193",
      "16",
      "1"
    ]
  },
  {
    "k": 5,
    "carrier": [
      "65",
      "33",
      "612",
      "66",
      "549",
      "32",
      "1"
    ]
  },
  {
    "k": 6,
    "carrier": [
      "129",
      "65",
      "1712",
      "130",
      "1585",
      "64",
      "1"
    ]
  },
  {
    "k": 7,
    "carrier": [
      "257",
      "129",
      "4884",
      "258",
      "4629",
      "128",
      "1"
    ]
  },
  {
    "k": 8,
    "carrier": [
      "513",
      "257",
      "14144",
      "514",
      "13633",
      "256",
      "1"
    ]
  }
]
```
Then 120,000 seeded exact integer controls compared every formula and one-read inversion against direct 4×4 carrier multiplication for X from1 to10^6. The replay uses only the left top row and right last column; unused entries in those check matrices are dummy zeros, not graph carriers. Physical construction was proved above and the selector carriers were counted independently.
```json
[
  {
    "X": 1,
    "vertices": 55,
    "Rbits": 13,
    "K": "5",
    "L": "9",
    "QD": "32",
    "QE": "84"
  },
  {
    "X": 2,
    "vertices": 84,
    "Rbits": 20,
    "K": "17",
    "L": "33",
    "QD": "224",
    "QE": "612"
  },
  {
    "X": 3,
    "vertices": 84,
    "Rbits": 20,
    "K": "17",
    "L": "33",
    "QD": "224",
    "QE": "612"
  },
  {
    "X": 4,
    "vertices": 87,
    "Rbits": 21,
    "K": "17",
    "L": "33",
    "QD": "224",
    "QE": "612"
  },
  {
    "X": 7,
    "vertices": 87,
    "Rbits": 21,
    "K": "17",
    "L": "33",
    "QD": "224",
    "QE": "612"
  },
  {
    "X": 15,
    "vertices": 116,
    "Rbits": 28,
    "K": "65",
    "L": "129",
    "QD": "1712",
    "QE": "4884"
  },
  {
    "X": 27,
    "vertices": 119,
    "Rbits": 29,
    "K": "65",
    "L": "129",
    "QD": "1712",
    "QE": "4884"
  },
  {
    "X": 64,
    "vertices": 151,
    "Rbits": 37,
    "K": "257",
    "L": "513",
    "QD": "14144",
    "QE": "41412"
  },
  {
    "X": 89,
    "vertices": 151,
    "Rbits": 37,
    "K": "257",
    "L": "513",
    "QD": "14144",
    "QE": "41412"
  },
  {
    "X": 125,
    "vertices": 154,
    "Rbits": 38,
    "K": "257",
    "L": "513",
    "QD": "14144",
    "QE": "41412"
  },
  {
    "X": 1000,
    "vertices": 215,
    "Rbits": 53,
    "K": "4097",
    "L": "8193",
    "QD": "1079264",
    "QE": "3221412"
  },
  {
    "X": 1000000,
    "vertices": 381,
    "Rbits": 95,
    "K": "4194305",
    "L": "8388609",
    "QD": "62778896432",
    "QE": "188319912084"
  }
]
```
```js
function g(p){if(!p)return 1n;let v=p/2n;return p%2n?g(v):g(v)+v+v%2n}
function powAbove(x){let y=1n,k=0;while(y<=x){y*=2n;k++}return[y,k]}
function params(X){X=BigInt(X);let [T,k]=powAbove(2n*X);if(k%2){k++;T*=2n}let K=T+1n,L=2n*T+1n,q=2n*K-3n,s=2n*L-3n,D=4n*T+2n*(3n**BigInt(k))-2n,E=8n*T+2n*(3n**BigInt(k+1))-2n,alpha=T/2n,beta=T;
 let M=X*(4n+alpha+beta+2n*D+q+2n*E+s+D*E),[R,j]=powAbove(2n*M);
 return{X,T,k,K,L,q,s,D,E,alpha,beta,R,j,vertices:(k+2)+(k+3)+(j+k+1)+(2*j+k+2)}}
function mod(a,m){return(a%m+m)%m}
function inv(a,m){let [u,v]=[a,m],[x,y]=[1n,0n];while(v){let q=u/v;[u,v]=[v,u-q*v];[x,y]=[y,x-q*y]}if(u!==1n)throw Error("gcd");return mod(x,m)}
function center(z,m){return 2n*z>m?z-m:z}
function obs(x,p){let [H,h,Q,U,V,d,e]=x,{K,L,q,s,D,E,alpha,beta,R}=p;
 let f0=H+V+U+Q-(alpha+beta)*h, f1=D*(V+Q)-q*h, f2=E*(U+Q)-s*h,f3=D*E*Q;
 return K*L*(f0+R*f1+R*R*f2+R*R*R*f3)-L*e-K*d}
function decode(N,p){let {K,L,q,s,D,E,alpha,beta,R}=p,e=center(mod(-N*inv(L,K),K),K),d=center(mod(-N*inv(K,L),L),L),F=(N+L*e+K*d)/(K*L),f=[];
 for(let i=0;i<3;i++){let z=center(mod(F,R),R);f.push(z);F=(F-z)/R}f.push(F);
 let Q=f[3]/(D*E),h=mod(-f[1]*inv(q,D),D),V=(f[1]+q*h)/D-Q,U=(f[2]+s*h)/E-Q,H=f[0]-V-U-Q+(alpha+beta)*h;
 return[H,h,Q,U,V,d,e]}
function mul(A,B){return A.map((row,i)=>row.map((_,j)=>row.reduce((s,x,k)=>s+x*B[k][j],0n)))}
function mat(H,h,Q,U,V,d,e){return [[h,U-h,d-h,H-h],[0n,Q,0n,V-h],[0n,0n,0n,e-h],[0n,0n,0n,h]]}
function Lmat(B,K,D){let P=K*B;
 let s=mat(2n*K-1n,K,D,2n*K,D-2n*K+3n,K-1n,0n); // e not used in active left multiplication
 let a=mat(g(P),1n,1n,P+1n,1n,1n,1n); // Q,V,e not used in top row
 return mul(a,s)}
function Rmat(B,L,E){let a=Lmat(B,L,E);return [[a[0][0],0n,0n,a[0][3]],[0n,0n,0n,a[0][1]],[0n,0n,0n,a[0][2]],[0n,0n,0n,a[0][0]]]}
let rng=123456789;function rand(n){rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng%n}
let checks=0,rows=[];
for(let X of [1,2,3,4,7,15,27,64,89,125,1000,1000000]){
 let p=params(X),LM=Lmat(p.R,p.K,p.D),RM=Rmat(p.R*p.R,p.L,p.E);
 for(let t=0;t<10000;t++){let h=BigInt(1+rand(X)),H=h+BigInt(rand(X-Number(h)+1)),Q=h+BigInt(rand(X-Number(h)+1)),U=h+BigInt(rand(X-Number(h)+1)),V=h+BigInt(rand(X-Number(h)+1)),d=BigInt(rand(2*Number(U)+1))-U,e=BigInt(rand(2*Number(V)+1))-V,x=[H,h,Q,U,V,d,e],N=obs(x,p),Y=mul(mul(LM,mat(...x)),RM),y=decode(N,p);
 if(N!==Y[0][3]+Y[0][0]||x.some((v,i)=>v!==y[i]))return {p,x,N,Y,y,LM,RM};
 checks++;}rows.push({X,vertices:p.vertices,Rbits:p.j,K:p.K.toString(),L:p.L.toString(),QD:p.D.toString(),QE:p.E.toString()})}
return{checks,rows}
```

## 5. Cross-session dictionary

- [opus:2026-03-24:S293](https://github.com/eliottcassidy2000/math/commit/33498bc66f5f044f208bcd6ef9b96b12ad5e7344): triangular wiggly cube and scalar collisions: the actual two-sided experiment distinguishes the context quotient, not the entire original orientation cube.
- [klein:2026-07-01:S79](https://github.com/eliottcassidy2000/math/commit/6cdf5d39e624856085c6185372f74a9196ff3825): CRT quarter-fold and metric irreducibility: separate coprime signed channels first; then a dependent mixed coefficient remains and needs a balanced-radix carry, rather than assuming Euler-product factorization.
- [opus:2026-07-14:S301](https://github.com/eliottcassidy2000/math/commit/080188e6cddcf8a193b49e965f7d0e449125e791): safe-measure floor and buffered rigidity: the strict gap R/2 is the exact separation margin; the signed remainder is isolated before decoding the interior.
- Euler's current Fourier reversal-parity theorem distinguishes the even-path supports before taking their scalar sum. Here the signed root paths require separate CRT reads before summing the same-root bilinear count. Local symmetry cancellation can remove a register only when its actual consumer permits it.

No proof of Chan–Pak or other open conjecture claimed. The constructive payoff is a one-count fingerprint for every source with bounded fusion carrier, including banks of arbitrary graph order. It strengthens observation, not absolute target placement.
