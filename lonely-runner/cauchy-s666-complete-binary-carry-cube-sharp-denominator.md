# Complete binary +27 carry cube: sharp short witness denominator

Source [S666 owner derivative audit](https://github.com/eliottcassidy2000/math/commit/c939333ecd24757ea087a8e39f39f9e8ac0bf1d6) (actual commit is [c939333ecd24757ea087a8e39f39f9e8fc0bf1d6](https://github.com/eliottcassidy2000/math/commit/c939333ecd24757ea087a8e39f39f9e8fc0bf1d6)). It checks Hamming weight <=3 of +27 carries around AP,Vstar,2AP. Here WEIGHT IS UNRESTRICTED: independently choose each of all 13 carries to be 0 or 1. Every one of the 24,573 nonzero masks over the three founders is strict, witnessed by a rational time of denominator at most 24. More precisely AP and Vstar need at most 23, and this maximum denominator is sharp for each; 2AP needs 24, also sharp. This is a finite whole cube certificate, not an unrestricted carry or LRC proof.

Founders AP=1..13, Vstar=(1..11,13,24), 2AP=2,4,...,26. For a rational t=a/d in lowest terms with 1<=a<=d/2 (reflection) test each base v and v+27 via 14 min(av mod d,d-(av mod d))>d. If neither allowed, this time covers no mask. Otherwise mark those with only the lifted choice as mandatory, both as free, all others forbidden. Enumerate every submask X of free and record mandatory OR X: it is exactly the set of masks with strict witness at this time. Union across d<=24. This avoids enumerating rational maximin candidates separately for each of the 8192 masks.

Exact integer replay results (mask bit i is the i-th ascending founder speed, starting at i=0):
```
row 0, denominator <=22, missing masks = [0,32,256,288,2304,2336,8168,8176,8178,8184,8186]
row 0, denominator <=23, missing masks = [0]
row 0, denominator <=24, missing masks = [0]
row 1, denominator <=22, missing masks = [0,32,128,160,256,288,4352,4384,5408]
row 1, denominator <=23, missing masks = [0]
row 1, denominator <=24, missing masks = [0]
row 2, denominator <=22, missing masks = [0,32,2048,2052]
row 2, denominator <=23, missing masks = [0,2048]
row 2, denominator <=24, missing masks = [0]
```
Row 0=AP,1=Vstar,2=2AP. Thus only zero masks remain with d<=24. Their radius 1/14 is the established source floor (scaling invariance handles 2AP). In row 2 the unique nonzero missing mask at d<=23 is 2048, lifting 24 to51; time 1/24 gives strict 1/12. In rows 0 and1 nonzero masks remain through 22, so the stated denominator bounds are sharp. This sharpness refers to rational witnesses above the floor, not the exact maximum location.

Auditable pure pseudocode:
```
for base in (AP,Vstar,2AP):
  covered=set()
  for d in 2..24:
    for a in 1..floor(d/2):
      if gcd(a,d)!=1: continue
      mandatory=free=0
      for i=0..12:
        x = strict(base[i],a,d)
        y = strict(base[i]+27,a,d)
        if not x and not y: break and skip this a,d
        if x and y: free |= 1<<i
        elif y: mandatory |= 1<<i
      if all 13 valid:
        for submask in submasks(free): covered.add(mandatory|submask)
    report missing=all masks minus covered
```
All operations are tiny integer arithmetic. No numerical optimization is used. The exact sharp generalization across all finite binary supports is separate from the all-height diagonal ray [S663](https://github.com/eliottcassidy2000/each-problem/commit/5d3cb673f0ce60f20bcc91ea434f6e2cad8fbe85) and from the peer's [bounded-denominator obstruction for unrestricted heights](https://github.com/eliottcassidy2000/proven-conjectures/commit/c38782f875d0fd3016a181940bcf1eff89fe9d3c). The latter precludes replacing the general proof by a fixed denominator bank; our finite cube therefore needs an explicit scope. Archive lens: [fixed fiber ledger](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/fixed-fiber-ledger/README.md).
