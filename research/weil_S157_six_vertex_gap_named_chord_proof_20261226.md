# Six-vertex 21 gap by named chord constraints and weighted 3×3 cut

Transfer 357/5415, chronological index 5002, S157. This is an elementary compression of the archived six-vertex census, not a new unrestricted gap. Source: [S157 cycles](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session157_gaps_20261103/cycles/README.md). We use its odd-cycle packing identity H=1+2C+4D on six vertices, where C counts directed triangles and pentagons and D counts unordered complementary directed triangle pairs. Busch's bound and component factorization already reduce H=21 to order at most six; the archived lower-order cases are unchanged. The point here is to avoid enumerating the 512 boards for six vertices.

## D>0: weighted torus cut, no census

Name one complementary pair A=(a0,a1,a2), B=(b0,b1,b2), both cyclic in increasing index mod 3. M[i,j]=1 iff ai→bj. Exchange the two shores if necessary so the number k of ones is at most four. Each one gives a mixed odd cycle with exactly two cross edges for each of four possible offsets whose target matrix entry is zero:

- triangle with two A sites: (i−1,j);
- triangle with two B sites: (i,j+1);
- pentagon with three A sites: (i+1,j+1);
- pentagon with three B sites: (i−1,j−1).

These cycles are distinct because their unique A→B edge, lengths and shore sizes determine their internal directed paths. Including the original two triangles gives

C >= 2+4k-W,

where W counts unordered pairs of ones in the same row or same column with weight one, or on the same slope-one diagonal mod 3 with weight two (other pairs weight zero). Every such pair is counted exactly once in W, except the diagonal pairs are counted twice, as required. This weighted cut is a lower bound because pentagons with four cross edges were omitted.

If k=0 or 1, there cannot be any odd cycle with four cross edges. Thus C=2 or 6 and D=1. If k=2, the cut gives C>=9 unless both ones are on the same slope-one diagonal. Rotate rows and columns to put the latter at (0,0),(1,1). Two additional pentagons are a0,b0,a1,b1,a2 and a0,b0,a1,b1,b2 (cyclic closure understood), so C>=10. These also work for k=3 with all three diagonal entries one. For k=3 not all on one diagonal, W<=4, hence C>=10. For k=4, the partition of the ones over the three diagonal classes is (3,1),(2,2), or (2,1,1). In the first case W<=6+2 (a site outside a diagonal class has at most one same-row and one same-column contact in it); in the second W<=4+4; in the third W<=2+5. Hence C>=10.

If D>=2, k>=2 and there must be at least two ones in distinct rows and columns, because a second complementary pair consists of two mixed triangles with disjoint A→B arcs. For k=2 those ones have W=0 or 2; the case W=2 had the two extra pentagons. Thus D>=2 implies C>=10 and H>=29. If D=1 then C cannot be 8: k<=1 gives 2 or 6; k>=2 gives at least 9. This excludes 21 in all D>0 cases without any orientation census.

## D=0: exact chord clauses and 13 small rows

A strong six-vertex tournament has a directed spanning cycle, so label it with arcs i→i+1 mod 6. Set x_i=1[i→i+2], y_i=1[i→i+3], with y_{i+3}=1−y_i. Enumerating the ten unordered partitions of six sites into triples by their cyclic gaps gives D=0 exactly when all the following conditions hold:

1. x_i OR x_{i+3}=1 for i=0,1,2 (complementary consecutive triples);
2. it is not the case that both x0=x2=x4 and x1=x3=x5 (alternating triples);
3. for each i mod 6, NOT(x_{i+1}=x_{i+2}=1 and y_i=y_{i+2}=0) (the other six complementary pairs).

For the last clause, the two triples are {i,i+1,i+3} and {i+2,i+4,i+5}; each is cyclic exactly when its short chord is forward and its long chord backward. Rotating the fixed cycle or simultaneously reversing the labels and all arcs implements the dihedral action on the six x bits. The 13 bracelet representatives (using decimal sum 2^i x_i) are 0,1,3,5,7,9,11,15,21,23,27,31,63: by weight there are 1,1,3,3,3,1,1. At weight two the two marked positions have distances 1,2,3; at weight three the circular gaps are (1,1,4),(1,2,3),(2,2,2). Complement supplies the other weights. 

Conditions 1 and 2 leave 7,15,23,31. Condition 3 gives the following allowed long-chord masks o=sum_{i=0}^2 2^i y_i; the full list of 13 rows is shown. To reproduce the table by hand, triangle count t is
sum_i (1−x_i) + [x0=x2=x4] + [x1=x3=x5] + sum_i (x_i+x_{i+1})(1−y_i).
For pentagons, let p_z be the number on the complement of z. Choose the least remaining vertex r and sum A[r,a]A[a,b]A[b,c]A[c,d]A[d,r] over the 24 permutations (a,b,c,d) of the other four vertices. Here A is the binary arc matrix just defined by the two chord registers and the forward cycle. This is a five-site check, not a Hamilton path enumeration. The table includes each p_z separately so each row can be verified with this formula.

| x mask | o | t | (p0,p1,p2,p3,p4,p5) | C |
|---:|---:|---:|---|---:|
| 7 | 1 | 6 | 1,1,2,2,0,0 | 12 |
| 7 | 3 | 4 | 0,1,1,1,0,0 | 7 |
| 7 | 6 | 6 | 0,2,2,1,1,0 | 12 |
| 7 | 7 | 4 | 0,1,1,1,0,0 | 7 |
| 15 | 3 | 5 | 0,1,1,1,1,0 | 9 |
| 15 | 6 | 5 | 0,1,1,1,1,0 | 9 |
| 15 | 7 | 4 | 0,1,1,1,1,0 | 8 |
| 23 | 1 | 7 | 1,1,3,3,0,1 | 16 |
| 23 | 3 | 6 | 0,1,2,2,0,1 | 12 |
| 23 | 6 | 7 | 0,3,3,1,1,1 | 16 |
| 23 | 7 | 6 | 0,2,2,1,0,1 | 12 |
| 31 | 6 | 6 | 0,1,1,1,1,1 | 11 |
| 31 | 7 | 6 | 0,1,1,1,1,1 | 11 |

No C=10 occurs. Combined with the weighted cut this excludes H=21 for all strong six-vertex tournaments. With the inherited Busch and small-order argument it applies to all tournaments. The D>0 argument is table-free; the remaining 13 explicit rows are finite hand-checkable arithmetic. The result is a proof compression and named-contact interpretation, not a full Hamilton-spectrum classification.

## Archive and peer connections
- [H gap residue structure](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/h_gap_structure.py): at six vertices the missing H=7,21,35,39 cannot all follow one residue pattern. Our named cut explains the 21 barrier without suggesting a modulus-only principle.
- [Balanced continuum gap carrier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-1177-balanced-continuum-mechanism-and-gap-carrier.md): literal teeth and their gap geometry survive the scalar mass; here the weighted same-diagonal contact is precisely what must survive.
- [Chi7 split form and Fano orientation boundary](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-2523-chi7-hamilton-energy-split-form-and-fano-boundary.md): a signed scalar can lose the physical orientation; here the cross-contact cut alone also loses the alternating pentagons.
- [Peer masked Walsh switching](https://github.com/eliottcassidy2000/each-problem/commit/93e3ce5123e7b42fc36c29cf8ac888efcf79c8c7): physical pair boundary determines the leading averaged Hamilton damage. The weighted torus boundary here instead gives a direct lower bound on a named cycle count.
