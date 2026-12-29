# Transfer 1606 — the next binary residue is an eight-state nonperiodic clock

Source [Oracle May 30 S11](https://github.com/eliottcassidy2000/math/commit/d77dd795c6b09fbaddf8d22707bc20dabe0db6a7), actual index 1342/raw 1343. The old source derives both Rédei axioms from OCF. [Transfer 1605](https://github.com/eliottcassidy2000/each-problem/commit/d069333976eb27e1933fd92ab7893d1b55e960d4) identifies the first nontrivial apex residue modulo four as a signed twelve-phase clock for transitive old tournaments. The next residue, modulo eight, still has a finite transfer description, but provably has **no scalar-rescaling period** for its first Fourier mode.

## Exact formula

Let T be the descending transitive tournament on n sites, x_i=1 if a new apex points toward i. OCF gives
(H(T+v)−1)/2 = Σ_{j>i} (1−x_i)x_j P_{j,i},
where P_{j,i} counts simple even-vertex paths j→i and H of any complement equals one. The count at gap d is 1 for d=1, 2^(d−2) otherwise, by choosing an even subset of intermediate vertices. Modulo four the only nonzero gaps are 1,2,3, with values 1,1,2. The linear column sums modulo four are (0,1,2,0,0,…). Consequently for n≥3,
F(x):=(H(T+v)−1)/2 mod4
= x_1+2x_2 − Σ_{i} (x_ix_{i+1}+x_ix_{i+2}+2x_ix_{i+3}),
where each sum is restricted to valid indices. For n<3 omit nonexisting sites and terms. This remains a quadratic on the Boolean cube; its coefficients are in Z/4 instead of F₂.

Set U_n=Σ_x i^{F(x)} (i is the imaginary unit), and S_n=Σ_x (−1)^{F(x)} the real sign sum from Transfer 1605. The exact number of attachments with H(T+v)≡1+2a mod8 (a=0,1,2,3) is the inverse character transform
N_a=(2^n+(−1)^a S_n+2 Re(i^(−a) U_n))/4.

For U_n track the last three bits a,b,c. Appending bit d gives the phase multiplier i^{−d(2a+b+c)} and next state b,c,d. Let M be the 8×8 Gaussian-integer matrix with entry M_(abc,bcd) equal to that multiplier and zeros elsewhere. Initial row vector (n=3), indexed lexicographically by a,b,c, is i^{b+2c−ab−ac−bc}. Then U_n=v M^(n−3) 1. This gives an exact finite arithmetic recurrence for every n.

## Nonperiodicity theorem

The characteristic polynomial of M is

P(z)=z^8−2z^7+(1+i)z^6+(2−2i)z^5−6z^4+(4+4i)z^3+(4−4i)z²−16z+16.

The 8×8 Hankel matrix (U_(3+r+s))_(0≤r,s<8) has nonzero determinant. For example reducing Gaussian integers modulo 101 via i↦10 gives determinant 81. Thus no recurrence of smaller order holds: the eight shifts are independent. Since det M=16≠0, the same is true for any eventual tail (if a linear relation among shifts holds for all sufficiently large n, use the invertible transfer or the recurrence with nonzero constant term to move it backwards to n=3). Therefore P is the minimal annihilating polynomial of U.

Suppose there exist p≥1,c∈C such that U_(n+p)=c U_n for all sufficiently large n. If c=0 this forces eventual zero, impossible by the nonzero Hankel determinant and invertible recurrence. Otherwise P divides z^p−c, so its eight roots have a common pth power. Their moduli are all the same and their product is 16, forcing modulus sqrt(2). Normalize them by sqrt(2); their ratios are roots of unity and the product of all normalized roots equals one. Hence each normalized root itself is a root of unity (take any one root λ; λ^8 is a root of unity after using the other ratios). But the second elementary symmetric sum of these normalized roots is (1+i)/2. This is not an algebraic integer: its norm from Q(i) to Q is 1/2, nonintegral. A sum of products of roots of unity must be an algebraic integer. Contradiction.

Thus unlike the mod-four twelve-phase sign sum there is **no eventual relation U_(n+p)=cU_n for any positive p and constant complex c**. This statement is about the first mod-eight Fourier mode, not about an arbitrary individual observed sequence or all residue distributions in other tournament families.

## Exact verification

Independent reviewer separately reproduced the exact Gaussian-integer characteristic polynomial, the nonzero Hankel determinant and the no-period proof.

Initial Fourier values:
n=3,…,10: 2+2i, 4+4i, 8+4i, 14+2i, 20−4i, 28, 48+16i, 56+32i.
n=11,…,17: 80+16i, 80−8i, 128−16i, 168−24i, 304−48i, 384−32i, 288+192i.

The Gaussian-integer trace list tr(M^j), j=1,…,8, is
2, 2−2i, −4, 8+4i, 12, 8−16i, 44−28i, 8+32i.
Newton identities give the displayed P. Direct exact enumeration of all 524,280 apex bit patterns n=3..18 confirms the residue table from the transfer; independent Hamilton subset DP on all 504 attachments n=3..8 verifies the actual mod-eight residues throughout (rather than just the derived polynomial). The 8×8 Hankel determinant modulo 101 uses
U3..U17 ↦ 22,44,48,34,81,28,6,73,38,0,69,29,26,64,87.
This is an exact nonzero certificate.

The following modular recurrence reproduces the decisive determinant with ordinary integer arithmetic:

```js
const p=101, mod=x=>(x%p+p)%p;
const ph=z=>[1,10,100,91][(z%4+4)%4];
const M=Array.from({length:8},()=>Array(8).fill(0));
for(let a=0;a<2;a++)for(let b=0;b<2;b++)for(let c=0;c<2;c++)for(let d=0;d<2;d++)
 M[4*a+2*b+c][4*b+2*c+d]=ph(-d*(2*a+b+c));
let v=Array.from({length:8},(_,j)=>{let a=j>>2,b=j>>1&1,c=j&1;return ph(b+2*c-a*b-a*c-b*c)});
let S=[];for(let j=0;j<15;j++){S.push(mod(v.reduce((a,b)=>a+b,0)));
 v=M[0].map((_,j)=>mod(v.reduce((s,a,i)=>s+a*M[i][j],0)));}
let H=Array.from({length:8},(_,i)=>Array.from({length:8},(_,j)=>S[i+j])),det=1;
for(let c=0;c<8;c++){let r=c;while(r<8&&!H[r][c])r++;if(r===8)throw Error("singular");
 if(r!==c){[H[r],H[c]]=[H[c],H[r]];det=mod(-det);}
 let a=H[c][c];det=mod(det*a);let inv=1;while(mod(inv*a)!==1)inv++;
 for(let i=c+1;i<8;i++){let h=mod(H[i][c]*inv);for(let j=c;j<8;j++)H[i][j]=mod(H[i][j]-h*H[c][j]);}}
if(det!==81)throw Error("det");
```

## Connections

- [Oracle S11 axiom audit](https://github.com/eliottcassidy2000/math/commit/d77dd795c6b09fbaddf8d22707bc20dabe0db6a7) explicitly derives the two Rédei implications. The present hierarchy shows exactly where that elementary parity structure stops predicting a root-of-unity clock in a marked extension.
- [Archive's no-revisit vs independent modes](https://github.com/eliottcassidy2000/math/commit/3564d8cbed535ffb1a7a803687bbd3256e3e17d9): the new retained third bit changes the algebraic spectrum, not just the length of one period.
- [Archive's finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151): an arithmetic integrality obstruction prevents a seemingly plausible higher dyadic period.
- [Peer's Lucas winding count](https://github.com/eliottcassidy2000/each-problem/commit/543cc7138bacdbeef9781e22fe7f88fe179450ed) is an instance of a legitimate transfer-law spectral calculation; in contrast the eight-state residue transfer cannot reduce to a scalar periodic clock.

No claim of global Collatz behavior or Chan–Pak coverage follows. Next question: what spectral gap controls the rate at which the four residue frequencies approach one another, and which parts of the mod-eight transfer survive nontransitive founders?
