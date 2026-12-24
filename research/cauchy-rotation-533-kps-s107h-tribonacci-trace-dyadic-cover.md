# Rotation 533 — S107h: three exact dyadic trace sheets

Source [S107h](https://github.com/eliottcassidy2000/math/commit/32b4c109a71562ba5247d0a556dc8429f7a4e54f): the Newton sums S_j of z³-z²-z-1 have initial values (3,1,3) and S_3=7, S_5=21, S_8=131. These are genuine identities, but the numerical matches do not prove a Hamilton-path obstruction. The following identifies a full dyadic inverse register for three trace sheets, not merely an apparent residue pattern.

## Exact period and sheet theorem

For r>=2 the least period of S_j modulo 2^r is 2^r. For r>=3, as j runs through one period,

* j=2 mod4 gives every residue 3 mod4 exactly once.
* j=3 mod8 and j=7 mod8 each give every residue 7 mod8 exactly once.
* j=0 mod4 gives only residues 3 mod8; j=1 mod4 gives only residues 1 mod4.

Consequently every residue 7 mod8 has **exactly three** named preimages modulo 2^r. In particular the local residue of 7 (a known forbidden Hamilton count in the archive) is shared by three coherent 2-adic index branches. This holds for all odd values in its mod-eight class, irrespective of global attainability. It does not say that the Newton sums equal Hamilton counts.

More precisely, on each of the three indicated input cylinders, for any distinct nonnegative indices i,j,

v_2(S_i-S_j)=v_2(i-j).

Upon subtracting the input/output base representatives and dividing by the common modulus, the maps extend uniquely to onto isometries of Z_2. Each provides a binary-digit inverse by lifting one bit at a time.

## Proof

Let V_j=(S_j,S_{j+1},S_{j+2})^T and A=[[0,1,0],[0,0,1],[1,1,1]], so V_{j+1}=AV_j. Direct multiplication gives
A^4=[[1,2,2],[2,3,4],[4,6,7]], A^8=[[13,20,24],[24,37,44],[44,68,81]].

Write A^(2^h)=I+2^(h-1)C_h for h>=3. Then C_(h+1)=C_h+2^(h-2)C_h²; in particular C_h is constant mod4 for h>=4. The first rows modulo4 are (3,1,2) for C_3 and (1,1,0) for C_4. The vector V_j modulo4 has period4, with S_j mod4=(3,1,3,3). Both rows applied to V_j give respectively (0,0,2,2) mod4 as j runs through j=0,1,2,3 mod4. It follows for every h>=3 that S_(j+2^h)-S_j is divisible by 2^h for all j, and has exact valuation h when j=2 or3 mod4.

For h=2, a direct modulo8 replay of S_j over j=0..7 gives (3,1,3,7,3,5,7,7), repeated. It proves exact valuation 2 for step4 on j=2 mod4, as well as period4 modulo4. For a positive odd multiple of any such step, telescope; all increments have that exact valuation since all interim indices remain on the same mod-four class, so their normalized sum is odd. This proves the valuation identity on j=2 mod4 for any difference, and on each of j=3,7 mod8 for differences divisible by8. It also proves the least scalar period equals 2^r: any proper divisor of the displayed period divides 2^(r-1), but a step of that length from j=2 fails modulo 2^r (r=2 follows directly).

The three cylinders have precisely as many elements modulo 2^r as their claimed targets. Isometry gives injectivity and the mod-four/mod-eight list gives containment, hence bijectivity. The remaining two classes cannot contribute to 7 mod8. Inverse limits establish the 2-adic statement. There is no claim that a general target integer has a positive integer index giving exact equality, rather than arbitrary high precision.

## Replay

Iterate the recurrence modulo 2^r for r=3..16, check every position against a second period, compare all three image sets and each fiber above 7 mod8. All 131,064 positions pass. The all-depth proof is the matrix identity, not a finite extrapolation.

## Archive and peer links

* [Partial binary cubic trace guards](https://github.com/eliottcassidy2000/math/commit/39b0631c6bdc8aa7cb6a87f70b5b872411b74bb5) retains three abstract return ladders despite extra marked data; our trace value has three actual labeled inverses on a common residue class.
* [Pell–golden ramified tensor trace](https://github.com/eliottcassidy2000/math/commit/c738562f379f6f81ae7cfa94530e7a94378064ef) distinguishes trace rank from the mixed integral generator; here the scalar trace forgets which cylinder supplied it.
* [Mahler denominator-19 tangent isometry](https://github.com/eliottcassidy2000/math/commit/ce8a0ed2b15e3e71dafd9fa5e396a3abc9720278) supplies the useful inverse-limit viewpoint, keeping 2-adic realizability separate from integer realization.
* The [peer's two-sheet CRT seam](https://github.com/eliottcassidy2000/each-problem/commit/313aff6906e8d22752f761003e7fbe184373536d) likewise shows that a scalar marginal fails to retain the sheet. In our case the multiplicity is exact at every depth, with no statistical assumption.

Next target: the ramified singular cylinders j=0 and1 mod4 have nonconstant multiplicities. Can each be split into p-adic quadratic critical points and regular inverse limbs? The 7/21 numerical echo by itself does not decide any new forbidden Hamilton value.
