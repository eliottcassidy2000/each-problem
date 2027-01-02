# Double-root hole: an explicit antipodal margin and Lipschitz radius

Full source read: [Pockets and holes at wheels and double roots](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/pockets.tex), blob 055389043e517305bbe956107b6889d7e353fda9. Section 37 defines pockets by compact clopen token sets isolated on T-post edges; wheel pockets use a union of firm test triangles, and double-root pockets use a virtual triangle. The difficult last step selects a continuous positive radial function below the capped dangerous-position radius d(u), with opposite radius sum>1. The source uses compactness of an increasing sequence of inf convolutions. The following conditional refinement exposes the local quantitative inputs. No earlier physical token hypotheses are independently established here.

## Physical assumptions inherited from the source

Translate the double root x to zero, h=sqrt(3)-1. For narrow labels A,B the feet have radii 0<L_A,L_B<h, and their partner roots are y_i=(1+L_i)e_i (unit e_i). Short dangerous positions of color i lie in the closed unit ball about y_i; the other bound is r_A>=1-L_B and r_B>=1-L_A. The wide color is never short. Let F_A,F_B,F_C be the corresponding closed dangerous-position sets. By the source's closedness/properness and exclusion of fill or original exterior at its own foot f_i=L_i e_i, each distance ε_i=dist(f_i,F_i)>0. If a dangerous-color set is empty, any positive clearance can be chosen.

## Quantitative short-radius charge

For a point p of color i with r=|p|<h, the disk test gives
p·e_i >= (r^2+(1+L_i)^2-1)/(2(1+L_i)).
Consequently
|p-f_i|^2 = r^2+L_i^2-2L_i(p·e_i) <= (r^2-L_i^2)/(1+L_i).
Hence
r >= sqrt(L_i^2+(1+L_i) ε_i^2) = L_i + Δ_i,
where Δ_i>0. The inequality is sharp on the partner circle for a given radius. In particular the missing source margin can be priced by the literal distance to the forbidden foot.

A second consequence of the same disk inequality, dividing by r and using AM-GM, is
(p/r)·e_i >= κ_i = sqrt(1-(1+L_i)^(-2)) >0.
Thus two unit directions of short occurrences of the same narrow color have sum of length at least 2κ_i; they cannot even be approximately antipodal within this chordal threshold.

## Explicit smoothing

Define d(u)=min(1, first dangerous radius on the ray u), as in the source; d(u)>=1-h. Put κ=min(κ_A,κ_B) and
η=min(2h-1, h-L_A, h-L_B, max(Δ_A,Δ_B), 1-h)>0.
For any two directions v,w with |v+w|<2κ, we have d(v)+d(w)>=1+η.
Indeed if a radius is capped at 1 the other is at least 1-h. If both uncapped radii are >=h, their sum is >=2h. If one is short and the other long, use r_A>=1-L_B or r_B>=1-L_A. If both are short, the cone bound excludes equal narrow colors, and the cross-color pair has sum at least 1+Δ_A and at least 1+Δ_B by the two independent radius inequalities. This proves the asserted quantitative margin.

Choose integer n>max(1/(1-h),1/κ,2/η). Let
d_n(u)= min_v(d(v)+n|u-v|)-1/n.
This is n-Lipschitz, strictly less than d(u), and positive by d>=1-h. Minimizers v,w for u,-u exist by compactness and lower semicontinuity; each has original angular displacement <=1/n since d<=1 and d>=0. Thus |v+w|<=2/n<2κ, and
d_n(u)+d_n(-u)>=1+η-2/n>1.
The resulting open star-shaped disk has continuous positive radius, closure avoiding the dangerous set, diameter <=2, and an explicit antipodal separation margin at least η-2/n. This is exactly the source's radial-map conclusion under its earlier physical assumptions, replacing only the final nonquantitative selection.

The geometric analogue is a two-port defect budget: the literal foot clearance becomes a quadratic radial charge, while the excluded same-color cone controls the smoothing scale. No algebraic proof of Collatz or extra wheel case follows. The quantity ε_i is a new explicit local datum, not a universal numeric bound across all configurations.
