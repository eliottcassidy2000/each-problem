# GLn sections 63–65: what the literal trace-on-kernel deck recovers

Pinned 9924a353b78b2920c20fdf585ae0e302d6206451. Challenge sections 63–65, complete actual source reads:
Reciprocity/FontaineMazur/Local/Parameters/AtEll/Statement.lean
Reciprocity/FontaineMazur/Local/Parameters/AtEll/PeriodSpace.lean
Reciprocity/FontaineMazur/Local/Parameters/AtEll/Main.lean
Reciprocity/FontaineMazur/Automorphy/CMFields/PlacesOverEll/Statement.lean
Reciprocity/FontaineMazur/Automorphy/CMFields/InfinitePlaces/Statement.lean
Reciprocity/FontaineMazur/Automorphy/CMFields/Statement.lean
Reciprocity/FontaineMazur/Automorphy/HasseWeil/SerreGammaFactor/HodgeTate/Defs.lean.
The source really compares trace on D intersect ker monodromy^k, with normalization by (sqrt p)^(jw). PeriodBasis.combine is injective, identifies D, and map_ker identifies every named kernel; IsFontaineWith explicitly requires the intertwiners. HasTateWeights is an eventual semilinear basis statement, not just a trace equality.

New abstract reconstruction: over an algebraically closed characteristic-zero field, let F invertible semisimple and N nilpotent with NF=p FN, p>1 an integer. Given dimension r, the finite deck T_k(j)=tr(F^j|ker N^k), 1<=k,j<=r, determines the pair (F,N) up to simultaneous conjugacy. Normalize away any known scalar Frobenius weight before reading. Since ker N^k are F-stable, T_k(j)-T_{k-1}(j) are power sums on graded layers. Pad each multiset with zeros to length r; Newton identities through r recover each multiset, and invertibility lets us strip the zeros.

Decompose into the p-orbits of F eigenvalues and the chain maps N from layer j to j-1. A homogeneous Jordan chain basis exists (equivalently the finite oriented type-A quiver interval decomposition); elementary construction chooses bases of the nested images im N^a intersect ker N homogeneous in F, then lifts chains in the appropriate eigenvalue spaces. A chain with bottom eigenvalue lambda contributes p^(k-1)lambda to the kth kernel quotient precisely if its length is >=k. Therefore for each lambda the multiplicity of p^(k-1)lambda on layer k equals number of chains beginning at lambda of length>=k. Difference with layer k+1 at p^k lambda gives the exact number of length-k chains. Every block is determined. This is stronger than the previous sharp rank bottleneck: it determines the actual named interval decomposition in the semisimple setting. Without semisimplicity, F=I versus nontrivial unipotent with N=0 gives identical decks and different F; no general ordinary conjugacy conclusion. Additional inertial actions and arithmetic period realizability are not reconstructed here. Source coverage, not compiled Lean verification or a global Fontaine–Mazur proof.
