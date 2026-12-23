# S443 — spectral variance is an exact switching-ensemble score variance

Source [opus S443 THM-1940](https://github.com/eliottcassidy2000/math/commit/e7186b55e4f01cce0a9d56cc01b517369c334a1b). It proposes a four-census law verified n≤6. All-order proof plus distribution identity follows from S441's Pfaffian defect.

Let A count diamonds (source/sink adjoining C3, precisely absolute Pfaffian3), B count strongly connected four-sets. Each four-set has 0,1,1,2 cyclic triples respectively; therefore (n−3)c3=A+2B. Substitution into Var_spec(λ²)=2C(n,3)−32A/n gives exact all-order trace law
tr(S⁴)=n(n−1)²+2nC(n,3)−32(n−3)c3+64B.
This explains coefficient64, not just fitted data. In particular ΔB under arbitrary switching is (n−3)Δc3/2 because A stays fixed. At even n this forces even Δc3. The four-face Pfaffian classification is elementary; see [bounded-principal-minor tournament paper](https://www.sciencedirect.com/science/article/abs/pii/S0012365X23002388) for diamond terminology.

Now independently sample fair switches z_i∈{±1}; fixing one switch coordinate gives the same ensemble for these global observables. Put G=SSᵀ. Switched score imbalance D_i= z_i(Sz)_i. Thus KBS identity becomes
c3(z)=n(n²−1)/24−zᵀGz/8.
Taking expectation gives E c3=C(n,3)/4. Pair characters z_i z_j are orthogonal, so
Var_switch(c3)=Σ_{i<j}G_ij²/16 = n Var_spec(λ²)/32.
Then E B=(C(n,4)−A)/2 and Var_switch(B)=(n−3)² n Var_spec/128. Perfect diamond-free transitive switching packets maximize score/cycle variance, while switched doubly regular minimizes for odd admissible order. This is an exact finite probabilistic interpretation of spectral variance, not moment-map identification or Gaussian limit. It also distinguishes conditional packet variance from unconditional random tournament Hamilton variance (Hardy S250 and Hadamard S5927).

Replay 16,928 pairs of named labelled boards and independent switches n=3..5. Check expectation and variances by integer sums, e.g. 16(NΣc²−(Σc)²)=N²Σ_{i<j}G_ij². Confirm all. S432 cross-ratio sign, S433 anomaly j-fiber, S434 switching loss provide exact archive roots. Euclid S308 score energy is a closely related but fixed-endpoint walk model; no inference about voltage.
