# Level-11 carry: exact prime-power period and minimal consecutive phase read

Let c_r=a_(2^r) for the weight-two level-11 newform [11.2.a.a](https://www.lmfdb.org/ModularForm/GL2/Q/holomorphic/11/2/a/a/). The Hecke prime-power recurrence is c_0=1,c_1=-2,c_(r+2)=-2c_(r+1)-2c_r. Study the carry sequence b_r=floor((12c_(r+1)+4c_r)/13), with N_r=12c_(r+1)+4c_r and u_r the least nonnegative residue of N_r modulo13. Then N_0,...,N_3=(-20,16,8,-48); N_(r+4)=-4N_r. The residues u_r cycle through (6,3,8,4,2,1,7,10,5,9,11,12). The exact image is
  b_(r+24t)=(4096^t N_r-u_r)/13.

For M=7^a3^b>1, define T=7^max(0,a-1) 3^max(0,b-2), with a,b>=0. The exact period of b modulo M is 24T. Indeed 4096-1=3^2*5*7*13, so LTE gives ord_M(4096)=T. Direct 24-value replay gives period exactly24 modulo3 and7, so any period mod M is a multiple of24. At phase r=0, N_0=-20 is coprime to M, so a multiple 24t is a period iff 4096^t=1 mod M.

## The minimal consecutive read distinguishing all positions in the period

- M=3: exactly FIVE consecutive b-residues.
- M=3^b,b>=2: exactly THREE.
- M=7^a,a>=1: exactly FOUR.
- M=7^a3^b,a,b>=1: exactly THREE (including b=1).

Here all reads identify the phase and the radial scale 4096^t mod M; they do not recover an unbounded real magnitude past the exact modulo period.

For the upper bounds, it suffices to inspect the 24-phase table modulo 3,9,7,21 respectively: at lengths five,three,four,three all phases are distinct. Once r mod24 is known, one of N_r,N_(r+1) is a unit modulo M (all N_r involve only 2,3,5 and at most one of the consecutive terms is divisible by 3), so the first two b's recover 4096^t through 13b+u. That power generates the full group of units 1 modulo7 (if a>0) and 1 modulo9 (if b>=2), or 1 modulo3 if b=1. Thus it determines t mod T.

For M=3 the length-four collisions are {12,13} and {15,21}; for the mixed and pure higher-3 cases a persistent adjacent-pair collision supplies the lower bound. Specifically phases 19 and22, with the same scaling A=B=4096^-1 mod M (t=T-1), both yield carry residues (-1,0). Indeed the four numerators at phases 19,20,22,23 are (-12288,20480,-8192,49152); divide by4096 to get (-3,5,-2,12), and subtract their residues (10,5,11,12) then divide by13. The next carry separates these two phases since the corresponding forcing residuals differ by one.

For pure 7, the only triple collision mod7 is {2,17}. It persists mod7^a: write the two unknown scales A,B for the phase2 and phase17 pairs. Solving the two pair equations gives A=1/8, B=-3/2048. Both are 1 modulo7, hence are exact powers of4096 mod7^a. The third term agrees because the forcing recurrence
  b_(r+2)+2b_(r+1)+2b_r=-(u_(r+2)+2u_(r+1)+2u_r)/13
has the digit sequence (2,2,2,1,1,2,3,3,3,4,4,3); phases2 and17 have equal digits. At four reads they are distinguished by the base table.

## The exact unique pair collision in every mixed modulus

Reducing to modulo21, the only adjacent pair collision across distinct phases is {19,22}. Within a phase pair equality implies equal scale because one numerator is a unit. In the remaining different-phase case the two equations are
  -12288 A +8192 B = -1,
  20480 A -49152 B = -7.
Their determinant is 436207616, coprime to 21; the unique solution is A=B=1/4096. Hence for every a,b>=1 exactly **one** unordered pair of times in a full period gives an identical two-read transcript. This is a genuine wraparound ambiguity: an observer keeping only two consecutive coefficients cannot distinguish the two winding positions, independently of how high the prime powers are. Three consecutive coefficients resolve it. This is the phase/magnitude split, not a tournament realization theorem.

## Short exact replay

```js
const c=[1n,-2n];for(let i=2;i<=30;i++) c.push(-2n*c[i-1]-2n*c[i-2]);
const N=c.slice(0,-1).map((x,i)=>12n*c[i+1]+4n*x);
const mod=(x,m)=>(x%m+m)%m;
const u=N.map(x=>mod(x,13n)),B=N.map((x,i)=>(x-u[i])/13n);
for(const [M,k] of [[3n,5],[9n,3],[7n,4],[21n,3]]) {
 const words=n=>Array.from({length:24},(_,r)=>Array.from({length:n},(_,j)=>String(mod(B[(r+j)%24],M))).join(','));
 if(new Set(words(k)).size!==24 || new Set(words(k-1)).size===24) throw Error('read');
}
const carries=u.slice(0,12).map((a,i)=>(u[i+2]+2n*u[i+1]+2n*a)/13n);
console.log(carries);
```

Three archive comparisons: [corrected modular jet replay](https://github.com/eliottcassidy2000/math/commit/116709ee8cf22303254f6810344c9dec72be4dff) retains a dividing correction before reducing; [Fano averages and tournament carry](https://github.com/eliottcassidy2000/math/commit/e83fde9c613f98bee3c9af79a768c5049cd48445) distinguishes modular swap coverage from actual class realizability; [two-carry shell decoder](https://github.com/eliottcassidy2000/math/commit/385e2cd017e9b4ba108a627ce12de9fb2bf0629b) keeps coefficient and ordinary addition carry apart. Here the three-read witness is exactly the extra coefficient forcing digit missing from the two-read modulo record.
