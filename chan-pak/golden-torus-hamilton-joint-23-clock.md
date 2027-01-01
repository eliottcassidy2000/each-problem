# Joint golden-evaluation / Hamilton unit clock at 23 powers

Starting point [Euler's six-block construction](https://app.slack.com/archives/C0CR5PHT4LR/p1798845152769209), [previous 23-adic golden torus proof](https://github.com/eliottcassidy2000/each-problem/commit/f753963bcd3aab076fa8fc36f7d2f9847a9c4f40). Use ordered SCC sums of A directed triangles, B strong H=5 four-boards and arbitrary singleton padding. Full packing polynomial is (1+z)^A(1+2z)^B, H=3^A5^B, golden value phi^(2A+3B). These are actual tournaments; they need not be strong.

## Optimal common order for this SCC alphabet

At exponent e>=2, the smallest order in this restricted alphabet is c(e)=min{3A+4B:2A+3B=e,A,B>=0}. Maximize B subject to parity; c(3t)=4t, c(3t+2)=4t+3, c(3t+1)=4t+2 for t>=1. c(0)=0, c(1)=infinity. Thus it is strictly increasing on admissible exponents >=2. Modulo M=48*23^(a-1), the least admissible exponent for residue1 is M+1, and all other residues have least exponent r< M. Therefore entire torus first appears at exact order c(M+1)=4M/3+2, padding by singletons. This improves the fixed six-block budget but is not a claim of global optimality among all tournaments.

## A hidden joint congruence

Set q=23^a, M as above, N=22*23^(a-1), g=5/2 mod q (primitive). Write e=2A+3B mod M and h=log_g H mod N. Let l3=log_g3,l5=log_g5. The joint register map Z² -> Z/M x Z/N has columns (2,l3),(3,l5). Its image has EXACT index 2 at a=1 and 46 for every a>=2. More explicitly
- always h=e mod2;
- at a>=2, h=e mod23 as well;
- no other joint congruence exists.

Proof: g primitive by its order22 mod23 and nontrivial lift mod529, already established. Integer discrete logs at a=1,2,3:
a=1: l3=6,l5=21; D=2l5-3l3=24.
a=2: l3=94,l5=417; D=552.
a=3: l3=4142,l5=8513; D=4600=23*200.
Logs reduce coherently mod N at lower levels. Hence D is even, D mod11=2, and for all a>=3 its 23-valuation is exactly1 since D mod529=368. l3 even, l5 odd; for a>=2 l3=2,l5=3 mod23. The index is gcd of 2x2 minors of the four columns (2,l3),(3,l5),(M,0),(0,N), namely gcd(D,M*l3,M*l5,2N,3N,MN). At a=1 gcd(D,N)=2 and all other minors divisible2. For a>=2 gcd(D,N)=46 and every other minor divisible46. The displayed congruences cut out exactly that index, proving equality. Nonnegative A,B realize the entire image: add multiples of lcm(M,N) to either coordinate. This even gives a crude common order <=7(lcm(M,N)-1), padded with singleton spectators.

Thus both individual unit clocks are surjective, yet their joint physical read loses a 23-adic digit plus a sign bit. In particular 3,5 are not independent as Hamilton-unit and golden-evaluation coordinates at 23-power precision. This is a theorem for the triangle/four-board SCC alphabet, not all golden-unit tournaments or Chan–Pak. The next task is a genuine additional golden-unit packing polynomial that breaks h=e mod23 while preserving torus membership.

Replay:
```js
for(let a=1;a<=3;a++){
 let q=23**a,N=22*23**(a-1),g=5*((q+1)/2)%q,v=1,l3,l5;
 for(let i=0;i<N;i++){if(v===3)l3=i;if(v===5)l5=i;v=v*g%q}
 console.log(a,l3,l5,2*l5-3*l3,v)
}
```
