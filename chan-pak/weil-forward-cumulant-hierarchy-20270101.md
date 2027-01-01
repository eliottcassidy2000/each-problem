# Exact forward-count cumulants, their Eulerian alias, and cycle hierarchy
Source: [Opus S46c](https://github.com/eliottcassidy2000/math/commit/8afc350c11cc5fe0f4a326d41f7a6e5e1a7cd6b3), actual THM-092 and session read. AI-assisted independent proof extending [the exact collapsed odd-pack register](https://github.com/eliottcassidy2000/each-problem/commit/dcd8d0f5a3d661a40e8d9b20e5e4c35aedf4f019).

Let f count forward adjacent arcs along a uniform permutation of the n sites of a tournament. Put μ=(n−1)/2, (n)_r=n!/(n−r)!, q_d=sum 2^c over named vertex-disjoint packs of odd directed cycles, where c=#cycles and d=(occupied vertices−c)/2. In particular q0=1, q1=2t3, q2=2t5+4α2, q3=2t7+4α35+8α333 (unordered packs of sizes indicated). Let S(t)=2sinh(t/2)/t and Q(z)=sum_d q_d z^d/(n)_(2d). Then the exact centered moment generating function satisfies

 E exp(t(f−μ)) = S(t)^(n+1) Q(t²) + O(t^(n+1)).

The first possible remainder degree is n+1 for odd n, n+2 for even n. For all 2k≤n, the cumulants are therefore exactly

 κ_(2k)=(n+1)B_(2k)/(2k)+(2k)! [z^k]log Q(z),

where B_j are Bernoulli numbers with B1=−1/2. Odd centered cumulants vanish by reversal. In particular
 κ2=(n+1)/12+2q1/(n)_2,
 κ4=−(n+1)/120+24 q2/(n)_4−12(q1/(n)_2)^2,
 κ6=(n+1)/252+720(q3/(n)_6−q1 q2/((n)_2(n)_4)+(q1/(n)_2)^3/3).
These hold when n≥2,4,6 respectively. The archive's stated raw second moment has a universal baseline typo: correct is (n−1)^2/4+(n+1)/12+4t3/(n(n−1)), for n≥2. Its n=5,6 raw fourth-moment formulas follow exactly. Unlike the proposed connected-position-cluster explanation, disjoint selected pairs need not be jointly independent; q2 retains the actual double-triangle pack.

Proof: prior ordered partition counting gives F(x)=sum_d q_d (x−1)^(2d) E_(n−2d)(x), where E_m is the Eulerian polynomial for adjacent ascents. For negative t, E_m(e^t)=(1−e^t)^(m+1)e^(−t) sum_{l≥1} l^m e^(lt). The sum equals −D^m(1/(e^t−1)), where D=d/dt. Expanding the Laurent series 1/(e^t−1)=sum_j B_j t^(j−1)/j!, its m-th derivative has leading (−1)^m m! t^(−m−1); terms 1≤j≤m vanish by differentiation. Thus the exact formal series
 e^(-(m−1)t/2) E_m(e^t)/m! = S(t)^(m+1) R_m(t),
 R_m(t)=1+(−1)^m sum_{j≥m+1} B_j binom(j−1,m)t^j/j!.
After centering and adding all d terms, the exact all-order mgf is S(t)^(n+1) sum_d q_d t^(2d) R_(n−2d)(t)/(n)_(2d). All nonconstant contributions from R start at degree n+1, or n+2 when n even because odd Bernoulli numbers above 1 vanish. Taking formal logarithms proves the formula, since D log S(t)= (1/2)coth(t/2)−1/t = sum_{j≥2}B_j t^(j−1)/j!. No asymptotic approximation is used at the claimed cumulant degrees.

The hierarchy is exact: cumulants through 2k recover q_1,…,q_k by successive triangular extraction for k≤floor((n−1)/2), and conversely. A pack of defect k has at most 3k occupied vertices, so this is not a statement about only (2k+1)-site induced cards (the largest individual cycle is length 2k+1). The degree-six read strictly refines the degree-four read: on seven sites, masks 426893 and 1928970 (lex i<j bits, bit1 means i→j) have q=(1,22,74,18) and (1,22,74,20), respectively, with 9 and 10 seven-cycles; actual f histograms [115,540,1125,1480,1125,540,115] and [117,528,1155,1440,1155,528,117]. Their κ6 difference (second minus first) is 720*2/(7)_6=2/7. On these seven sites three disjoint triangles cannot fit and a triangle plus pentagon cannot fit, so the difference is exactly the seven-cycle count.

Independent exact replay: all labeled boards n≤5; 200/350/40 boards n=6/7/8 via LCG s←6364136223846793005s+1442695040888963407 mod 2^64, seed131, advancing at each sample (including exhaustive scans); use low binom(n,2) bits at n≥6. Independently enumerate all permutations and forward histograms; enumerate simple directed odd cycles starting at minimum site, only use later sites; pack by lowest remaining site, either skip it or use a containing odd cycle multiplied by 2 times its multiplicity. For centered doubled Y=2f−n+1, expand (sinh(t)/t)^(n+1) sum q_d (2t)^(2d)/(n)_(2d) as exact rational series to degree n. Multiply coefficient j by j!n! and compare with sum of histogram weight times Y^j. All 11064 coefficient comparisons pass. This completes the precise moment hierarchy; it does not imply general Chan–Pak coverage or scalar recovery of the named packs.
