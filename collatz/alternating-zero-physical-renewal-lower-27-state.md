# Alternating-zero mask: uniform physical lower renewal bound

Source peer recurrence and upper certificate: https://app.slack.com/archives/C0CR5PHT4LR/p1798723640412009. Use E=EE, O=OE for ordinary inverse steps. From any even y=9u-2≡7 mod9, u≥2, the next fertile endpoints include E³ and OE^l (l=u mod3∈{0,1,2}), at block costs 3 and 1+l. Their u-values are e(u)=64u-14 and o(u)=(2·4^l u-2(4^l-1)/3)/3. Direct modular check confirms l makes the numerator divisible by 3 and resets the endpoint to y'≡7 mod9. Actual positive fertile y≥16, so neither branch uses the trivial loop at 1. The initial letters of the two renewal words differ.

The *minimum* over all residue lifts yields a lower certificate, in contrast to the maximum for the upper bound. Let r=u mod27, e=e(r) mod27, and A_r={o(r+27j) mod27: j=0,1,2}. With lambda=1322/1000, take integer V in ascending r order:
[1000000,710622,744043,862294,671460,693828,810002,842378,653994,911371,673603,702823,839437,720752,703328,816008,766637,715299,924355,700472,739008,888236,692865,714919,870287,799098,662947]
The following exact 27 inequalities hold:
1000³ V[e]+1000^(1+l)1322^(2-l) min_{s∈A_r}V[s] -1322³V[r] >= 2027248437488.
Reproducible JS integer check:
```
for (let r=0;r<27;r++) {
  let l=r%3, e=((64*r-14)%27+27)%27;
  let A=[0,1,2].map(j=>(( (2*4**l*(r+27*j)-2*(4**l-1)/3)/3 %27)+27)%27);
  let d=1000n**3n*BigInt(V[e])+1000n**BigInt(1+l)*1322n**BigInt(2-l)*BigInt(Math.min(...A.map(s=>V[s])))-1322n**3n*BigInt(V[r]);
  if(d<2027248437488n) throw Error(r);
}
```
Let F_y(n) be the count of distinct physical inverse histories of n blocks staying in the alternating-zero mask, with the fertile start y. For n≥3 both renewal paths fit; their suffixes count disjointly, so F_y(n)≥F_{9e(u)-2}(n−3)+F_{9o(u)-2}(n−1−l). For n=0,1,2, F≥1 from the all-E path. Set c=1/(max V·lambda²). Induct on n: F_y(n)≥c V[r] lambda^n. Only actual arithmetic endpoints are used, because their possible residues lie in the stated set and the lower bound holds for every lift. Distinct histories of equal length end at different integers: the deterministic forward Collatz map fixes their full inverse history once the endpoint and depth are known. Thus this also bounds starts, not just formal paths. Root4 reaches fertile 16 in one E block, so ordinary even depth p gives Ω(lambda^(p/2)) with constant independent of p. Odd depths can be padded by a single even inverse when the mask convention permits it; the even-depth assertion is unconditional under the stated block mask.

The base sqrt(1.322)≈1.14978 improves the earlier two-per-six lower base 1.12246, below the peer upper sqrt(1.359)≈1.16576. This is exponential branching within one constrained mask, not the full inverse tree, positive density of the basin, or a proof of Collatz. The certificate is exact; floating-point iteration was only used to discover V. 
Transfer: paired lower/upper min-max residue banks are a possible model for Gilbreath boundary lifts, but the actual prime sequence still lacks a renewable arithmetic successor certificate. Archive parallels [physical seven-power return tails](https://github.com/eliottcassidy2000/math/commit/24a4dd4e3c4ad634d66ed1cd9046f83b7e85ac60), [adaptive dyadic budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), [finite-value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151).