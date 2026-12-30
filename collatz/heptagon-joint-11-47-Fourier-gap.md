# Joint 11×47 heptagon CRT mixing with a certified rational Fourier gap

Following the seminar's exact reflection/translation chart, the strict seven-step positive-credit words have affine maps x↦(81x+B)/128 where B∈{65,73,85,89,101}. Modulo M=11·47=517, inverse 128 is 206 and the multiplier A=142 is an involution: A=-1 mod11, A=1 mod47. The five offsets C=(465,45,449,239,126) give independent *counting-law* steps on a bank of concatenated strict word cylinders, not independent choices of one actual positive orbit.

Two successive words give translation by A c_i+c_j. All 25 pairs are distinct residues mod517 (checked below); no repeated pair offsets. Let mu be their uniform probability mass. Fourier at k is
   muhat(k) = C_hat(Ak) C_hat(k),
where C_hat(k)=(1/5)sum_c exp(2πikc/517).
The full mixed character spectrum is needed; separate mod11 and mod47 projections do not determine the joint distribution. We certify directly that |muhat(k)|<837/1000 for every k!=0. The true numerical maximum is about .8360183; the bound uses no floating eigenvalue decisions.

Indeed for d_ij = least absolute residue of k(c_i-c_j), let t=157 d_ij/(50M) <= π d_ij/M <= π/2. The elementary Taylor lower bound sin(u)≥u-u³/6 on [0,π/2] and monotonicity of sin imply
   |C_hat(k)|² = 1-(4/25)sum_(i<j)sin²(πd_ij/M)
               <= 1-(4/25)sum_(i<j)(t-t³/6)².
Only integer comparisons over 516 modes remain. For fixed initial mark, total variation to uniform after 2r strict blocks is at most sqrt(516)/2 ·(.837)^r by Parseval and Cauchy–Schwarz. This is a genuine joint CRT finite-cylinder mixing theorem, with a worse rate than the mod11 projection alone; it does not imply that a given trajectory changes its winding or takes strict return blocks.

Exact rational certificate:
```js
const M=517n,C=[465n,45n,449n,239n,126n],a=142n,T=50n*M,D=6n*T**3n,den=25n*D**2n;
if(a*a%M!==1n)throw Error("involution");
let pairs=new Set;for(let x of C)for(let y of C)pairs.add((a*x+y)%M);
if(pairs.size!==25)throw Error("pairs");
function ub(k){
 let sum=0n;
 for(let i=0;i<5;i++)for(let j=i+1;j<5;j++){
  let d=((k*(C[i]-C[j]))%M+M)%M;
  d=d<M-d?d:M-d;
  let v=157n*d,N=6n*v*T*T-v**3n;
  sum+=N*N;
 }
 return den-4n*sum;
}
for(let k=1n;k<M;k++){
 let p=ub(k),q=ub(k*a);
 if(p<0n||q<0n||p*q*1000n**2n>=den**2n*837n**2n)
  throw Error("spectral bound");
}
```
The pi lower bound 157/50=3.14 is classical (it can also be certified by the elementary Machin arctangent series). Each selected parity cylinder after 2r strict blocks has period 2^(14r); because gcd(517,2)=1 the initial mark can be fixed independently by CRT in this finite counting bank. The two-block law and convolution are exact on that bank. This makes no claim of density of an integer's infinite parity tape.

Archive connections: [finite Fourier-to-Omega profile](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df), [Paley difference-set coverage](https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be), and [joint Smith transport](https://github.com/eliottcassidy2000/math/commit/88da33f4e3fc79ff1374736cbf799e5aee211cdb). The next required physical step is to use a named boundary charge and prove that its paths enter these cylinders; finite marginal or even joint mixing cannot supply that by itself.
