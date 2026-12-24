# S58 transfer: the Paley degree-two Walsh eigenvalue reverses again at 23

Source https://github.com/eliottcassidy2000/math/commit/388d05231e0dfbcb3a27c1e86fcf8979403d616e. HYP-512 proposed sign change of the quadratic Walsh eigenvalue at Paley between 11 and 19. The earlier S58 summary also gives an erroneous order-19 H magnitude; the independently verified number is 1,184,212,824,763 for interval. Here is a representation proof and exact continuation at 23.

Let p=2d+1, label skew sets by signs x_i=±1 selecting i or −i, i=1..d. Define J_ij=E[H(x)x_i x_j] for i≠j and set diagonal zero, i.e. degree-two Walsh coefficient matrix. For p≡3 mod4 let v_i=χ(i), the Legendre character. Multiplication by a∈F_p* acts on the sign vector by a signed permutation P_a, and H invariant implies P_a J P_a^T=J. The space has the odd-character regular decomposition (one copy of each character taking −1 to −1): equivalently, embed the sign coordinates as odd functions on F_p*, on which translations act by multipliers. The χ-character is real and one-dimensional, so v is an exact J eigenvector. This is true for every invariant scalar function, not only for Hamilton counts.
Its eigenvalue is
    λ_P=(1/d) E[H(x)((Σ_i v_i x_i)^2−d)].
No diagonal term should be silently included. The formula follows from v^T Jv/d; it is an exact Krawtchouk-like signed overlap moment.

**Exact results**, from all named skew sets, using the 94 exact multiplier-class H values in the later archive for p23 (BigInt decimal parsing, never binary64 for H):
[
  {
    "n": 7,
    "orbits": 2,
    "W": [
      "56",
      "56",
      "56"
    ],
    "den": "8",
    "lambda": 7,
    "cor": -1,
    "cov": "-672"
  },
  {
    "n": 11,
    "orbits": 4,
    "W": [
      "17952",
      "17952",
      "17952",
      "17952",
      "17952"
    ],
    "den": "32",
    "lambda": 561,
    "cor": -0.0878598795557071,
    "cov": "-422400"
  },
  {
    "n": 19,
    "orbits": 30,
    "W": [
      "-278761242080",
      "-278761242080",
      "-278761242080",
      "-278761242080",
      "-278761242080",
      "-278761242080",
      "-278761242080",
      "-278761242080",
      "-278761242080"
    ],
    "den": "512",
    "lambda": -544455550.9375,
    "cor": 0.7233383494222796,
    "cov": "19848398408220672"
  },
  {
    "n": 23,
    "orbits": 94,
    "W": [
      "13311576255627992",
      "13311576255627992",
      "13311576255627992",
      "13311576255627992",
      "13311576255627992",
      "13311576255627992",
      "13311576255627992",
      "13311576255627992",
      "13311576255627992",
      "13311576255627992",
      "13311576255627992"
    ],
    "den": "2048",
    "lambda": 6499793093568.355,
    "cor": 0.7304210204388936,
    "cov": "5086836240955371544576"
  }
]

λ_P(7)=7, λ_P(11)=561, λ_P(19)=−8711288815/16, λ_P(23)=1663947031953499/256 >0. Hence the sign reversal at 19 is not persistent. At 23 the Paley vector optimizes this quadratic mode positively again despite losing to interval in the true H ranking. The degree-two coefficient is therefore not a monotone crossover observer. The E-H Pearson correlation does remain positive at 19 and 23 (about .72334 and .73042), but is a different statistic; it cannot be substituted for λ.

## Exact replay
p7 and p11 were independently enumerated by subset DP, p19 by the exact previous orbit census, and p23 by the complete historical table https://github.com/eliottcassidy2000/math/blob/010c6da275e4f8abc552294f0792aa0efe9a1456/04-computation/experiments/tournament_pseudoprimes_20261021/circ_23.out (94 rows, exact integers). Its exhaustive coverage was independently audited in https://github.com/eliottcassidy2000/math/blob/010c6da275e4f8abc552294f0792aa0efe9a1456/04-computation/experiments/lattice_bridges_20261021/audit/a3_landscape_19_23.out. Every named sign vector receives a value by exact multiplier orbit; the table contains no missing orbit. J numerators and covariance use BigInt, approximate correlation only for descriptive purposes.
```javascript
function orbitKey(n,S){let z=Infinity;for(let a=1;a<n;a++){let m=0;for(let s of S)m|=1<<((a*s)%n);z=Math.min(z,m)}return z}
function Walsh(n,data){let d=(n-1)/2,M=new Map(data.map(x=>[orbitKey(n,x.S),BigInt(x.H)])),Q=new Set(Array.from({length:n-1},(_,i)=>(i+1)**2%n)),v=Array.from({length:d},(_,i)=>Q.has(i+1)?1:-1),X=Array.from({length:1<<d},(_,m)=>Array.from({length:d},(_,i)=>m>>i&1?-1:1)),J=Array.from({length:d},()=>Array(d).fill(0n));let hsum=0n,Esum=0n,HEsum=0n,H2sum=0n,E2sum=0n;for(let x of X){let S=x.map((v,i)=>v===1?i+1:n-i-1),H=M.get(orbitKey(n,S));if(H===undefined)throw Error("missing orbit");let a=Array(n).fill(0);for(let i of S)for(let j of S)a[(i-j+n)%n]++;let E=BigInt(a.reduce((s,t)=>s+t*t,0));hsum+=H;Esum+=E;HEsum+=H*E;H2sum+=H*H;E2sum+=E*E;for(let i=0;i<d;i++)for(let j=i+1;j<d;j++)J[i][j]+=H*BigInt(x[i]*x[j])}for(let i=0;i<d;i++)for(let j=i+1;j<d;j++)J[j][i]=J[i][j];let lam=J.map((r,i)=>r.reduce((z,x,j)=>z+x*BigInt(v[i]*v[j]),0n));let den=BigInt(X.length),cov=den*HEsum-hsum*Esum,ehcor=Number(cov)/Math.sqrt(Number(den*H2sum-hsum*hsum)*Number(den*E2sum-Esum*Esum));return{n,orbits:M.size,W:lam.map(String),den:String(den),lambda: Number(lam[0])/Number(den),cor:ehcor,cov:String(cov),matrix:J.map(r=>r.map(String))}}
const data23=[{"S":[1,2,3,4,5,6,7,8,9,10,11],"H":"16011537490557279"},{"S":[2,3,4,5,6,7,8,9,10,11,22],"H":"15826644871026833"},{"S":[1,3,4,5,6,7,8,9,10,11,21],"H":"15738561634339351"},{"S":[3,4,5,6,7,8,9,10,11,21,22],"H":"15676758240544201"},{"S":[1,2,4,5,6,7,8,9,10,11,20],"H":"15707158708284649"},{"S":[2,4,5,6,7,8,9,10,11,20,22],"H":"15678674351175027"},{"S":[1,4,5,6,7,8,9,10,11,20,21],"H":"15673766596480051"},{"S":[4,5,6,7,8,9,10,11,20,21,22],"H":"15678764809219147"},{"S":[1,2,3,5,6,7,8,9,10,11,19],"H":"15713312000171889"},{"S":[2,3,5,6,7,8,9,10,11,19,22],"H":"15693696121707693"},{"S":[1,3,5,6,7,8,9,10,11,19,21],"H":"15687077584553337"},{"S":[3,5,6,7,8,9,10,11,19,21,22],"H":"15694920374817625"},{"S":[1,2,5,6,7,8,9,10,11,19,20],"H":"15681333665883011"},{"S":[2,5,6,7,8,9,10,11,19,20,22],"H":"15681665309973405"},{"S":[1,5,6,7,8,9,10,11,19,20,21],"H":"15690699981353579"},{"S":[5,6,7,8,9,10,11,19,20,21,22],"H":"15827425916772611"},{"S":[1,2,3,4,6,7,8,9,10,11,18],"H":"15698396964082165"},{"S":[2,3,4,6,7,8,9,10,11,18,22],"H":"15684063900456241"},{"S":[1,3,4,6,7,8,9,10,11,18,21],"H":"15712168263207819"},{"S":[3,4,6,7,8,9,10,11,18,21,22],"H":"15702527566657203"},{"S":[1,2,4,6,7,8,9,10,11,18,20],"H":"15710062932525513"},{"S":[2,4,6,7,8,9,10,11,18,20,22],"H":"15688821728271493"},{"S":[1,4,6,7,8,9,10,11,18,20,21],"H":"15700901784846747"},{"S":[4,6,7,8,9,10,11,18,20,21,22],"H":"15726596920363449"},{"S":[1,3,6,7,8,9,10,11,18,19,21],"H":"15705560090659567"},{"S":[3,6,7,8,9,10,11,18,19,21,22],"H":"15679172905302687"},{"S":[2,3,4,5,7,8,9,10,11,17,22],"H":"15707177538645929"},{"S":[3,4,5,7,8,9,10,11,17,21,22],"H":"15714009525119931"},{"S":[1,2,4,5,7,8,9,10,11,17,20],"H":"15716035467060623"},{"S":[2,4,5,7,8,9,10,11,17,20,22],"H":"15721380561423969"},{"S":[1,4,5,7,8,9,10,11,17,20,21],"H":"15706335920201213"},{"S":[4,5,7,8,9,10,11,17,20,21,22],"H":"15710937730118961"},{"S":[2,3,5,7,8,9,10,11,17,19,22],"H":"15720262827086623"},{"S":[3,5,7,8,9,10,11,17,19,21,22],"H":"15717987909961701"},{"S":[1,2,5,7,8,9,10,11,17,19,20],"H":"15737613712279183"},{"S":[2,5,7,8,9,10,11,17,19,20,22],"H":"15676202675887269"},{"S":[1,5,7,8,9,10,11,17,19,20,21],"H":"15718669012643955"},{"S":[5,7,8,9,10,11,17,19,20,21,22],"H":"15787685481385981"},{"S":[1,2,3,4,7,8,9,10,11,17,18],"H":"15710022765911001"},{"S":[2,3,4,7,8,9,10,11,17,18,22],"H":"15693911980832697"},{"S":[3,4,7,8,9,10,11,17,18,21,22],"H":"15710120007154589"},{"S":[1,2,4,7,8,9,10,11,17,18,20],"H":"15683404524233535"},{"S":[2,4,7,8,9,10,11,17,18,20,22],"H":"15715478695147813"},{"S":[4,7,8,9,10,11,17,18,20,21,22],"H":"15711365176964495"},{"S":[1,2,7,8,9,10,11,17,18,19,20],"H":"15687521508710053"},{"S":[2,7,8,9,10,11,17,18,19,20,22],"H":"15692410867680545"},{"S":[7,8,9,10,11,17,18,19,20,21,22],"H":"15940720065516957"},{"S":[1,2,3,4,5,6,8,9,10,11,16],"H":"15706994408390423"},{"S":[2,3,4,5,6,8,9,10,11,16,22],"H":"15696274173303001"},{"S":[1,3,4,5,6,8,9,10,11,16,21],"H":"15670508749101727"},{"S":[3,4,5,6,8,9,10,11,16,21,22],"H":"15694324994998003"},{"S":[1,4,5,6,8,9,10,11,16,20,21],"H":"15716590365718055"},{"S":[4,5,6,8,9,10,11,16,20,21,22],"H":"15719895995554749"},{"S":[1,2,3,5,6,8,9,10,11,16,19],"H":"15695987373370331"},{"S":[2,3,5,6,8,9,10,11,16,19,22],"H":"15703114108074683"},{"S":[1,3,5,6,8,9,10,11,16,19,21],"H":"15703359087966863"},{"S":[3,5,6,8,9,10,11,16,19,21,22],"H":"15698463331967455"},{"S":[1,5,6,8,9,10,11,16,19,20,21],"H":"15674202796824653"},{"S":[5,6,8,9,10,11,16,19,20,21,22],"H":"15726323453351195"},{"S":[1,2,3,4,6,8,9,10,11,16,18],"H":"15694204978622609"},{"S":[2,3,4,6,8,9,10,11,16,18,22],"H":"15730165459061293"},{"S":[3,4,6,8,9,10,11,16,18,21,22],"H":"15719313532930451"},{"S":[4,6,8,9,10,11,16,18,20,21,22],"H":"15682080782979701"},{"S":[6,8,9,10,11,16,18,19,20,21,22],"H":"15766011878257673"},{"S":[1,2,4,5,8,9,10,11,16,17,20],"H":"15712185992691441"},{"S":[1,4,5,8,9,10,11,16,17,20,21],"H":"15677435269787443"},{"S":[4,5,8,9,10,11,16,17,20,21,22],"H":"15736038787682971"},{"S":[2,3,5,8,9,10,11,16,17,19,22],"H":"15680033738457037"},{"S":[3,5,8,9,10,11,16,17,19,21,22],"H":"15722722249514001"},{"S":[2,5,8,9,10,11,16,17,19,20,22],"H":"15697819270641773"},{"S":[5,8,9,10,11,16,17,19,20,21,22],"H":"15703796007029403"},{"S":[2,3,4,5,6,7,9,10,11,15,22],"H":"15708566318112871"},{"S":[2,4,5,6,7,9,10,11,15,20,22],"H":"15714148353039017"},{"S":[4,5,6,7,9,10,11,15,20,21,22],"H":"15723882958806661"},{"S":[1,2,5,6,7,9,10,11,15,19,20],"H":"15793033537964913"},{"S":[1,5,6,7,9,10,11,15,19,20,21],"H":"15711227635735237"},{"S":[5,6,7,9,10,11,15,19,20,21,22],"H":"15694960309783957"},{"S":[1,2,5,7,9,10,11,15,17,19,20],"H":"15689551826676285"},{"S":[1,5,7,9,10,11,15,17,19,20,21],"H":"15696699860647799"},{"S":[5,7,9,10,11,15,17,19,20,21,22],"H":"15688038105929693"},{"S":[1,2,7,9,10,11,15,17,18,19,20],"H":"15715934325633987"},{"S":[2,7,9,10,11,15,17,18,19,20,22],"H":"15714925321997995"},{"S":[1,7,9,10,11,15,17,18,19,20,21],"H":"15712737879747181"},{"S":[7,9,10,11,15,17,18,19,20,21,22],"H":"15707095648297723"},{"S":[1,4,5,6,9,10,11,15,16,20,21],"H":"15683612376727385"},{"S":[1,5,6,9,10,11,15,16,19,20,21],"H":"15749716584636029"},{"S":[1,4,6,9,10,11,15,16,18,20,21],"H":"15705617595311501"},{"S":[1,6,9,10,11,15,16,18,19,20,21],"H":"15700452074515263"},{"S":[1,4,9,10,11,15,16,17,18,20,21],"H":"15717814871888063"},{"S":[1,9,10,11,15,16,17,18,19,20,21],"H":"15710026314806079"},{"S":[3,4,5,6,8,10,11,14,16,21,22],"H":"15711895691629219"},{"S":[5,7,10,11,14,15,17,19,20,21,22],"H":"15760206976379349"},{"S":[1,4,5,6,10,11,14,15,16,20,21],"H":"15694131528192529"},{"S":[1,3,4,6,10,11,14,15,16,18,21],"H":"15720696951606199"}];
console.log(Walsh(23,data23));
```

Three archive lenses: S58's J eigenvalue transition, S56b's odd multiplier-character representation, and the October structural Paley extremality atlas (https://github.com/eliottcassidy2000/math/blob/010c6da275e4f8abc552294f0792aa0efe9a1456/05-knowledge/hypotheses/HYP-9357-paley-hamiltonian-path-maximality-and-the-kantor-galois-exceptional-primes-3-7-11.md). This does not disprove an eventual sign law, only the proposed one-way transition at 19; the unrestricted interval Hamilton maximizer remains open.
