# Ordinary Collatz: low reserve (m,v)=(3,2), exact forward/reverse dispatch of 88.02%

2026-12-25. Extends [Shannon's true reserve-parity gates](https://github.com/eliottcassidy2000/each-problem/commit/ab58832124e58c491b0fc93a51f44260965b47e8) and [Euler's q=23 mod32 six-step join](https://app.slack.com/archives/C0CR5PHT4LR/p1798180172858029). This is a least-positive-counterexample exclusion on actual integer trajectories, not a density assertion about divergent integers and not a modified Collatz map.

Use the genuine shortcut T(n)=n/2 if n even and (3n+1)/2 if n odd. A positive n cannot be the least nonconvergent seed if a finite actual trajectory hits an integer z<n, OR if its actual trajectory meets the actual future orbit of a smaller positive integer z. The latter need not have a forward height drop.

The original low even reserve m=3,v=2 is n=16q-1, q=7 mod8; split the four q classes modulo 32. Euler already closes q=23 mod32 uniformly. Indeed the first six odd-accelerated steps reach oddpart(729q+1); 32 divides the numerator on this class. If 64 divides it there is direct descent; otherwise the smaller odd w=(243q-5)/16 has the same next odd endpoint. Both comparisons hold for q>=23. We handle the remaining r=7,15,31 with an exact affine forward/reverse compiler at depth D=21.

## Compiler

For each r start with n=A t+B, q=r+32t, A=512,B=16r-1, t>=0 integer. Maintain an actual current shortcut site x=a t+b on the entire dyadic progression. If a is odd, split t=2s or 2s+1, substituting into *both* n and x; the child progression is exact and disjoint. If a is even, parity of x is fixed by b and the next shortcut updates its two affine coefficients exactly. Stop with a forward descent if a<=A and b<B. All current sites are positive by construction.

At every noninitial current site a separate reverse tree uses the actual inverse moves
    E(x)=2x,
    O(x)=(2x-1)/3 only if a=0 mod3 and b=2 mod3.
These conditions guarantee an actual odd positive predecessor on the full progression: the numerator is odd and divisible by 3. If its affine coefficients satisfy upper slope and strictly smaller positive intercept than the original n, this is a smaller seed with a literal common future. The reverse search uses at most G=14 edges. A safe prune is a*2^G>A*3^G, since the best possible remaining slope multiplier per reverse step is 2/3; no candidate of slope <=A can then occur within the remaining depth. This prune never rules out a certified all-lift smaller witness. All arithmetic is exact BigInt.

The search splits at most 21 times (so each initial r rail is partitioned into 2^21 dyadic residues). A stopped leaf at split depth d counts 2^(21-d) such residues, even though its proof covers infinitely many integer lifts. It may use up to 80 forward steps, but the actual fixed parity budget means the undecided leaves reach at most 30 forward shortcuts. No unresolved prefix is counted as a success.

## Results

Counts out of 2,097,152 per rail:
    q mod32     direct descent    smaller-orbit join    undispatched
       7             883400             984493              229259
       15            919212             631884              546056
       31           1326248             541429              229475
Together with Euler's full r=23 rail, **7,383,818 of 8,388,608** dyadic cylinders in the original (3,2) reserve class are now excluded, leaving fraction 1,004,790/8,388,608=0.11978030204772949. The 3^14 reverse cap genuinely helps: at D=18 with the same reverse depth, survivors on r=7,15,31 were 35,913,83,115,35,954 respectively, a coarser prior check.

The first shallow new named join is q=103 mod128 (from r=7), with 11 shortcut bits 11110110100, joining the smaller seed 1458t+1173 by one reverse odd step for n=2048t+1647. This demonstrates exactly the difference between physical common future and a sufficient height descent. The other surviving classes, especially r=15 mod32, remain explicit finite residue banks for a later compiler.

## Update the earlier rigorous bound

In Shannon's density accounting the m=3,v=2 class was fully retained after its earlier gates. Its mass among odd starts, with the q nonzero mod3 filter, is (1/16)(1/4)(2/3)=1/96. Each finite dyadic cylinder still retains exactly 2/3 under that filter by CRT. Thus subtract the certified fraction of this one previously unresolved class, with no other gate overlap:
    old upper bound - (7,383,818 / 8,388,608)/96
      = 6727301501089657052382960451338293 /
        124615124604835863084731911901282304
      = 0.05398463085779072... < 0.053985.
This reduces the upper density of **undispatched least-counterexample local profiles** below 5.3985% of odd starts (2.69925% of all integers), compared with Shannon's 6.3154%. This does not show divergent integers have that density or that all remaining profiles contain counterexamples; a least counterexample, if any, must lie among them.

## Full reproducible exact compiler
```js
const D=21,H=80,G=14,
 PO2=Array.from({length:G+1},(_,i)=>2n**BigInt(i)),
 PO3=Array.from({length:G+1},(_,i)=>3n**BigInt(i));
function gate(A,B,a,b,h){
 if(a<=A&&b<B&&b>0n)return true;
 if(h===0||a*PO2[h]>A*PO3[h])return false;
 if(a%3n===0n&&b%3n===2n&&gate(A,B,2n*a/3n,(2n*b-1n)/3n,h-1))return true;
 return gate(A,B,2n*a,2n*b,h-1)
}
for(let r of [7n,15n,31n]){
 let direct=0,join=0,live=0,leaves=0;
 function rec(A,B,a,b,d,h){
  if(a<=A&&b<B){direct+=2**(D-d);leaves++;return}
  if(h>0&&gate(A,B,a,b,G)){join+=2**(D-d);leaves++;return}
  if(h===H||(a%2n&&d===D)){live+=2**(D-d);return}
  if(a%2n){rec(A*2n,B,a*2n,b,d+1,h);rec(A*2n,B+A,a*2n,b+a,d+1,h);return}
  if(b%2n)rec(A,B,3n*a/2n,(3n*b+1n)/2n,d,h+1);
  else rec(A,B,a/2n,b/2n,d,h+1)
 }
 rec(512n,16n*r-1n,512n,16n*r-1n,0,0);
 if(direct+join+live!==2**D)throw Error("partition");
 console.log({r:String(r),direct,join,live,leaves})
}
```

Archive lenses: [named reverse joins and smaller witnesses](https://github.com/eliottcassidy2000/math/commit/226372b784c4ff8a9807142835ea036ed7ae36ba) separate actual orphan healing modes; [first-drop ledger](https://github.com/eliottcassidy2000/math/commit/66c9e21c09050c608929d23b2bd96c76585e9bbf) keeps physical parity before averaging; [local height tariff](https://github.com/eliottcassidy2000/each-problem/commit/b0003394c29902053d98776e2224ba5b784ad736) distinguishes one named path from the quotient's clock envelope. The conditional least-seed technique is not a proof of global Collatz. Next: extend the same compiler to the other low reserve classes while preserving exact density disjointness.

## Concurrent ternary refinement

[Lagrange's q mod9 gate](https://github.com/eliottcassidy2000/math/commit/9beac1b65ca8054e628073c904c0c842017e9b46) also applies on every residual dyadic cylinder. For q=2 mod9 the odd w=(128q-13)/9 is positive and below 16q-1; its ordinary shortcut path is w -> (64q-5)/3 -> 32q-2 -> 16q-1. (These maps use two odd shortcuts followed by one even.) Among q nonzero mod3, q=2 mod9 is exactly 1/6 of the lifts of every fixed dyadic cylinder. Hence independently remove one sixth of our remaining 1,004,790 cylinders' filtered mass. With that extra arithmetic test, the original filtered (3,2) class is **90.01830816268921%** dispatched and the earlier overall upper bound improves further to

    6701387547504791276415962721566773 /
    124615124604835863084731911901282304
    = 0.053776678944513406... < 0.053777.

This is the disjoint CRT combination of Lagrange's named two-predecessor gate and the larger dyadic compiler, rather than adding two marginal coverage percentages. It leaves the same distinction between least-seed exclusion and unconditional convergence.
