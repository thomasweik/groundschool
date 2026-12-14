/* CHEMISTRY & NANO TRACK. Follows the subject matter of Florida Tech's nanoscience/nanotechnology minor:
   materials science, nanotechnology (synthesis, structure, function) and materials characterization (STM, AFM, SEM, TEM, Raman, pore and particle sizing). */
(function(){
var r=String.raw, M=GS.M, N=GS.N, P=GS.P;
GS.track({id:'chem',name:'Chemistry & Nano',blurb:'From why atoms bond to how you image a single one. Built around materials science, nanotechnology and materials characterization.',units:[
{name:'Atoms and bonds',lessons:[
 {id:'atoms',title:'Atoms and orbitals',level:1,cards:[
  {h:'An atom is mostly electron cloud',t:'A nucleus of protons and neutrons holds nearly all the mass in a hundred-thousandth of the diameter. Everything chemistry cares about is the electrons around it.'},
  {h:'Electrons are standing waves',t:'An electron bound to a nucleus behaves like a wave trapped in a box. Only certain wave shapes fit, and each has a definite energy. Those allowed shapes are **orbitals**. They are maps of where the electron is likely to be found, not tracks it runs along.'},
  {h:'Shells fill from the bottom',t:'Each orbital holds at most two electrons, with opposite spin. This is the **Pauli exclusion principle**. Electrons fill the lowest energies first: 1s, 2s, 2p, 3s, 3p and so on.'},
  {h:'Why the periodic table has columns',t:'Chemistry is done by the outermost, or **valence**, electrons. Elements in the same column have the same number of them and behave alike. Sodium and potassium each have one and lose it eagerly. Neon and argon have full shells and do almost nothing.'},
  {h:'Two trends that explain most of chemistry',t:'Going right across a row, the nucleus gains protons and pulls the same shell tighter, so atoms shrink and hold electrons harder. Going down a column, new shells make atoms bigger and their grip weaker. **Electronegativity**, the pull on shared electrons, peaks at fluorine.'}
 ],qs:[
  M('An orbital is…',['a circular path an electron follows','a region describing where an electron is likely to be found','a kind of nucleus','a chemical bond'],1,'It is the shape of the electron’s standing wave.'),
  M('How many electrons can one orbital hold?',['One','Two, with opposite spins','Eight','Unlimited'],1,'The Pauli exclusion principle.'),
  M('Elements in the same column of the periodic table behave alike because they have the same…',['mass','number of valence electrons','number of neutrons','color'],1,'The outer electrons do the chemistry.'),
  M('Across a row from left to right, atoms generally…',['get larger','get smaller and hold electrons more tightly','stay the same','become metals'],1,'More protons pull the same shell inward.')
 ]},
 {id:'bonds',title:'Why atoms bond',level:1,cards:[
  {h:'Bonding lowers energy',t:'Two atoms bond when the combined arrangement of their electrons has lower energy than the atoms apart. The energy released is the bond energy. To break the bond you must pay it back.'},
  {h:'Ionic: give and take',t:'A metal with a loosely held electron meets a nonmetal that wants one. The electron transfers, leaving a positive and a negative ion that attract in all directions. The result is a crystal, like table salt: hard, brittle, high-melting, and an insulator until it is melted or dissolved.'},
  {h:'Covalent: sharing',t:'Two nonmetals share electrons in an orbital that spans both atoms. These bonds are strong and point in definite directions, which is why molecules have shapes. Diamond is one giant covalent network. So is silicon.'},
  {h:'Metallic: a shared sea',t:'Metal atoms pool their valence electrons into a sea that belongs to the whole piece. Because the bonding is not tied to particular neighbors, planes of atoms can slide without breaking it. That is why metals bend, conduct and shine.'},
  {h:'Polar bonds',t:'When two different atoms share electrons, the more electronegative one pulls them closer and becomes slightly negative. Water’s oxygen does this to its hydrogens. That small imbalance is responsible for most of what water does.'}
 ],qs:[
  P('Match the bond to its signature.',[['Ionic','electrons transferred; brittle crystals'],['Covalent','electrons shared; directional'],['Metallic','electrons pooled; bends and conducts'],['Polar covalent','shared unequally']],'How the valence electrons are held decides the properties of the material.'),
  M('Metals can be bent without shattering because…',['their atoms are soft','metallic bonding is not tied to specific neighbors','they contain water','they have no electrons'],1,'Atoms can slide past each other and stay bonded to the electron sea.'),
  M('A bond forms when…',['it raises the system’s energy','the bonded arrangement has lower energy than the separate atoms','atoms touch','temperature is zero'],1,'The difference is released, usually as heat.')
 ]},
 {id:'forces',title:'Forces between molecules',level:2,cards:[
  {h:'Weaker than bonds, and just as important',t:'Bonds hold atoms together inside a molecule. Much weaker forces hold molecules to each other. Those weaker forces decide whether something is a gas, a liquid or a solid, and they run everything at the nanoscale.'},
  {h:'Dispersion forces',t:'Electrons are always shifting. For an instant one side of an atom is slightly negative, which pushes on a neighbor’s electrons and makes a matching lopsidedness there. The two attract. Every atom and molecule feels this, and it grows with size. It is why a gecko can walk on glass.'},
  {h:'Dipoles and hydrogen bonds',t:'Molecules with permanent charge imbalance attract each other more strongly. The strongest case is the **hydrogen bond**: a hydrogen attached to oxygen or nitrogen, drawn to a lone pair on a neighbor. It holds water together, pairs the strands of DNA and folds proteins.'},
  {h:'Surface tension',t:'A molecule inside a liquid is pulled equally in all directions. One at the surface has no neighbors above it, so it is pulled inward. The surface acts like a stretched skin and tries to shrink, which is why drops are round.'},
  {h:'Wet or not',t:'If a liquid’s molecules are attracted to a surface more than to each other, the liquid spreads: **hydrophilic**. If less, it beads up: **hydrophobic**. A lotus leaf adds microscopic bumps so drops touch only the peaks and roll off, carrying dirt with them.'}
 ],qs:[
  M('Dispersion forces come from…',['permanent charges','momentary, shifting imbalances in electron clouds','nuclear forces','gravity'],1,'They act between all atoms and grow with the number of electrons.'),
  M('Hydrogen bonds are responsible for…',['the color of gold','water’s high boiling point and DNA’s base pairing','metallic conduction','radioactivity'],1,'They are much stronger than ordinary dipole attractions.'),
  M('Surface tension exists because surface molecules…',['are heavier','are pulled inward, having no neighbors above','are hotter','are charged'],1,'The liquid minimizes its surface area.')
 ]},
 {id:'crystals',title:'Crystals and their flaws',level:2,cards:[
  {h:'Atoms in rows',t:'In most solids atoms stack in a repeating pattern. Three patterns cover most metals: **face-centered cubic** (copper, aluminum, gold), **body-centered cubic** (iron at room temperature) and **hexagonal close-packed** (titanium, magnesium).'},
  {h:'Perfect crystals would be absurdly strong',t:'To shear a perfect crystal you would have to slide a whole plane of atoms over the next at once, breaking every bond together. Calculated that way, metals should be a hundred to a thousand times stronger than they are.'},
  {h:'Dislocations',t:'Real crystals contain line defects: an extra half-plane of atoms ending inside the crystal. Under stress this **dislocation** moves one row at a time, like a ruck sliding across a rug. Metals bend because dislocations glide.'},
  {h:'Every strengthening method is the same trick',t:'Make dislocations harder to move. Dissolve odd-sized atoms in the lattice: alloying. Tangle dislocations in each other: work hardening. Scatter tiny hard particles: precipitation hardening. Add more grain boundaries: grain refinement.'},
  {h:'Smaller grains, stronger metal',eq:r`\sigma_y = \sigma_0 + \frac{k}{\sqrt{d}}`,defs:[[r`\sigma_y`,'yield strength'],[r`d`,'average grain diameter']],t:'A dislocation cannot easily cross from one grain into a differently oriented neighbor. This is the Hall–Petch relation, and it is one reason nanocrystalline metals are so hard.'}
 ],qs:[
  M('Metals deform plastically mainly by…',['all bonds in a plane breaking at once','dislocations gliding through the crystal','melting','atoms evaporating'],1,'Moving a defect one row at a time takes far less stress.'),
  M('Alloying, work hardening and grain refinement all strengthen a metal by…',['making it denser','impeding dislocation motion','removing all defects','adding electrons'],1,'Anything that pins or blocks dislocations raises yield strength.'),
  M('According to Hall–Petch, making grains smaller…',['weakens the metal','strengthens the metal','has no effect','makes it magnetic'],1,'More boundaries, more barriers.')
 ]}
]},
{name:'Why small is different',lessons:[
 {id:'nanoscale',title:'The nanoscale',level:1,cards:[
  {h:'How small',t:'A nanometer is a billionth of a meter. A hair is about 80,000 nm wide. A red blood cell is 7,000. A virus is around 100. A DNA helix is 2. An atom is a few tenths. Nanotechnology works between about 1 and 100 nm.'},
  {h:'Surface takes over',eq:r`\frac{A}{V} = \frac{6}{d}`,defs:[[r`A/V`,'surface area per volume, for a cube or sphere of size d']],t:'Cut a 1 cm cube into 1 nm cubes and the total surface grows ten million times, to 6,000 m²: most of a soccer field, from one sugar cube.'},
  {h:'Most atoms end up at the surface',t:'In a 3 nm particle about half the atoms are on the surface. Surface atoms have missing neighbors and unsatisfied bonds. They are more reactive and less tightly held.'},
  {h:'Properties stop being constants',t:'Bulk gold melts at 1,064 °C. Gold particles 2 nm across melt hundreds of degrees lower. Bulk gold is inert. Nanoscale gold is a catalyst. Melting point, color, reactivity and strength all become functions of size.'},
  {h:'Gravity loses, stickiness wins',t:'Weight goes with volume and surface forces go with area. Shrink something and area wins. At the nanoscale, particles cling to everything, random molecular bombardment shoves them around, and inertia hardly matters.'}
 ],qs:[
  N('What is the surface-to-volume ratio of a 10 nm cube, in nm⁻¹?',0.6,'nm⁻¹',r`$6/d = 6/10$.`,0.01),
  M('Nanoparticles are often far more reactive than bulk material because…',['they are hotter','a large fraction of their atoms are at the surface','they are radioactive','they are lighter'],1,'Surface atoms have unsatisfied bonds.'),
  M('As gold particles shrink to a few nanometers, their melting point…',['rises','falls','stays at 1,064 °C','becomes undefined'],1,'Loosely held surface atoms dominate.'),
  M('At the nanoscale, which dominates a particle’s behavior?',['Gravity','Surface forces and thermal motion','Inertia','Air resistance only'],1,'Area-based effects beat volume-based ones.')
 ]},
 {id:'confinement',title:'Quantum dots and confinement',level:3,cards:[
  {h:'Squeeze a wave and its energy rises',eq:r`E_n = \frac{n^{2} h^{2}}{8 m L^{2}}`,defs:[[r`E_n`,'allowed energies of a particle trapped in a box'],[r`L`,'size of the box'],[r`m`,'particle mass'],[r`h`,'Planck’s constant']],t:'A trapped electron is a standing wave. A smaller box forces a shorter wavelength, and shorter wavelength means higher energy. Halve the box and the energies quadruple.'},
  {h:'A crystal small enough to be the box',t:'Make a semiconductor crystal only a few nanometers across and its electrons feel the walls. The crystal’s energy gap widens as it shrinks. This is **quantum confinement**, and such a crystal is a **quantum dot**.'},
  {h:'Color by size',t:'The gap sets the color of light emitted. Cadmium selenide dots 6 nm across glow red. At 2 nm the same material glows blue. Nothing about the chemistry changed. Only the size.'},
  {h:'Why gold nanoparticles are red',t:'This one is a different effect. Light’s electric field makes a metal particle’s free electrons slosh back and forth together. For gold particles tens of nanometers across, that sloshing resonates with green light, which is absorbed. What is left looks ruby red. Medieval stained glass is colored this way.'},
  {h:'Where you have seen them',t:'Quantum dots make the pure reds and greens in “QLED” displays. They tag cells in biology and appear in new solar cells. The 2023 Nobel Prize in Chemistry went to their discovery and synthesis.'}
 ],qs:[
  M('Making a quantum dot smaller shifts its emission toward…',['red','blue','infrared','it does not change'],1,'Tighter confinement, larger gap, higher-energy photons.'),
  M('In the particle-in-a-box model, halving the box size multiplies the energy levels by…',['one-half','two','four','eight'],2,r`Energy goes with $1/L^2$.`),
  M('Gold nanoparticles in glass look red because…',['gold oxidizes','their electrons resonate with and absorb green light','they are hot','of quantum confinement of the band gap'],1,'A collective oscillation called a plasmon resonance.')
 ]},
 {id:'carbon',title:'Carbon: graphene, tubes and balls',level:2,cards:[
  {h:'One element, many materials',t:'Carbon has four valence electrons and can bond in different geometries. Four bonds in a tetrahedron gives diamond: hard, transparent, an insulator. Three bonds in a flat sheet gives graphite: soft, black, a conductor.'},
  {h:'Graphene',t:'A single sheet of graphite, one atom thick, with carbon in a honeycomb. It was first isolated in 2004 by peeling graphite with sticky tape. For its weight it is the strongest material measured, and electrons move through it almost without scattering.'},
  {h:'Nanotubes',t:'Roll a graphene sheet into a seamless cylinder about a nanometer wide. Depending on the angle of the roll, called **chirality**, the tube is either a metal or a semiconductor. Same atoms, same bonds, different electronics.'},
  {h:'Fullerenes',t:'Sixty carbons close into a cage shaped like a soccer ball: C₆₀, the buckyball, found in 1985. Twelve pentagons among the hexagons are what curve the sheet shut.'},
  {h:'The catch',t:'Individual tubes and sheets have spectacular properties. Bulk material made from them does not yet, because load and current have to hop between tubes held together only by weak forces. Getting nanoscale properties into large parts is the central problem of nanocomposites.'}
 ],qs:[
  M('Graphene is…',['a carbon cage','a single atomic layer of carbon in a honeycomb','a form of diamond','a polymer'],1,'One sheet of graphite.'),
  M('Whether a carbon nanotube is metallic or semiconducting depends on its…',['length','chirality: the angle at which the sheet is rolled','color','temperature only'],1,'The roll angle changes which electron waves fit around the tube.'),
  M('Bulk nanotube materials underperform single tubes mainly because…',['tubes are weak','load must transfer between tubes through weak forces','carbon corrodes','they melt'],1,'The interfaces, not the tubes, are the weak link.')
 ]}
]},
{name:'Seeing and making',lessons:[
 {id:'probe',title:'STM and AFM',level:2,cards:[
  {h:'Light is too coarse',t:'You cannot see detail much smaller than half the wavelength of what you look with. Visible light bottoms out near 200 nm. Atoms are a thousand times smaller. So you feel the surface instead.'},
  {h:'Tunneling',t:'An electron is a wave, and its wave leaks a short way into places it classically cannot go. Bring a metal tip within a nanometer of a conducting surface and electrons cross the gap without touching. That is **quantum tunneling**.'},
  {h:'The scanning tunneling microscope',t:'Tunneling current falls about tenfold for every extra 0.1 nm of gap. That extreme sensitivity is the whole instrument. Scan the tip, adjust its height to hold the current steady, and the record of height is a map of the surface. Strictly, it maps electron density, not atoms as balls.'},
  {h:'The atomic force microscope',t:'A sharp tip on a tiny springboard, the cantilever, is dragged or tapped across the surface. Forces between tip and sample bend it. A laser bounced off its back measures the bend. It needs no current, so it works on insulators, in air and in liquid.'},
  {h:'Which one when',t:'STM needs a conducting sample and gives the finest resolution. AFM works on almost anything and can also measure stiffness, friction and adhesion. Both are slow and see only the surface. The STM’s inventors won the 1986 Nobel Prize.'}
 ],qs:[
  M('An STM image is built from…',['reflected light','tunneling current between tip and sample','scattered X-rays','sound'],1,'The feedback loop keeps the current constant by moving the tip.'),
  M('STM is so sensitive to height because tunneling current…',['is constant','changes exponentially with the gap','is very large','depends on color'],1,'A tenth of a nanometer changes it by about a factor of ten.'),
  M('To image an insulating polymer film you would choose…',['STM','AFM','neither','a compass'],1,'AFM measures force, so no current has to flow.'),
  M('An AFM detects the surface by…',['measuring the bending of a cantilever','counting photons','weighing the sample','heating it'],0,'Usually with a laser reflected off the cantilever.')
 ]},
 {id:'electron',title:'Electron microscopes',level:2,cards:[
  {h:'Electrons as short-wavelength light',eq:r`\lambda = \frac{h}{p}`,defs:[[r`\lambda`,'wavelength of the electron'],[r`p`,'its momentum']],t:'Everything that moves has a wavelength. An electron accelerated through 100,000 volts has one of about 0.004 nm: a hundred thousand times shorter than visible light.'},
  {h:'SEM: scan and collect',t:'A scanning electron microscope sweeps a fine beam across the surface. At each point the beam knocks out low-energy **secondary electrons**, which a detector counts. Edges and slopes release more, so the image looks like a lit, three-dimensional object.'},
  {h:'TEM: shine through',t:'A transmission electron microscope sends the beam through a sample thinner than about 100 nm. Denser or thicker regions scatter more. The best instruments resolve individual columns of atoms.'},
  {h:'More than a picture',t:'The beam also makes each element emit X-rays at its own characteristic energies. Measuring them, a technique called EDS, tells you what the sample is made of, point by point. Electron diffraction tells you its crystal structure.'},
  {h:'The price',t:'Electrons scatter off air, so the column is under vacuum. Insulating samples charge up and must be coated with a thin metal film. Thin sections for TEM take hours to prepare. And the beam can damage what it looks at.'}
 ],qs:[
  M('Electron microscopes out-resolve light microscopes because electrons…',['are charged','have a far shorter wavelength','are heavier than photons','move slower'],1,'Resolution is limited by wavelength.'),
  M('An SEM image is formed mostly from…',['electrons transmitted through the sample','secondary electrons knocked from the surface','visible light','sound waves'],1,'Which is why it shows surface shape so well.'),
  M('A TEM sample must be…',['thick and conductive','extremely thin','magnetic','liquid'],1,'The beam has to pass through it.'),
  M('EDS in an electron microscope tells you…',['the sample’s temperature','which elements are present','its mass','its age'],1,'Each element emits X-rays at characteristic energies.')
 ]},
 {id:'spectro',title:'Raman, pores and particle size',level:3,cards:[
  {h:'Molecules are springs',t:'Bonded atoms vibrate against each other at frequencies set by their masses and bond stiffness, just like a mass on a spring. Each kind of bond has its own set of frequencies: a fingerprint.'},
  {h:'Raman scattering',t:'Shine a laser on a sample. Almost all the light bounces off unchanged. About one photon in ten million gives a little energy to a molecular vibration and comes back slightly redder. The size of that shift is the vibration’s frequency.'},
  {h:'What it is used for',t:'Raman identifies materials without touching them. It is the standard test for carbon: graphene, nanotubes and diamond each have unmistakable peaks, and one peak’s shape tells you how many layers of graphene you have.'},
  {h:'Measuring surface area with gas',t:'Cool a powder and let nitrogen stick to it one molecule thick. Count how much gas that took and you know the surface area. This is the **BET method**. Activated carbon and zeolites come in above 1,000 m² per gram.'},
  {h:'Sizing particles by their jiggle',t:'Particles in a liquid are knocked about by the molecules around them. Small ones move fast and large ones slowly. **Dynamic light scattering** watches how quickly scattered laser light flickers and works back to the size.'}
 ],qs:[
  M('A Raman spectrum reveals…',['a sample’s weight','the vibrational frequencies of its bonds','its magnetic field','its tunneling current'],1,'The frequency shifts are a fingerprint of the bonds present.'),
  M('The BET method measures…',['particle color','surface area, from how much gas adsorbs','crystal structure','melting point'],1,'One layer of gas molecules covers a known area each.'),
  M('In dynamic light scattering, smaller particles…',['move more slowly','diffuse faster, so the scattered light flickers faster','do not scatter light','sink at once'],1,'Brownian motion is faster for smaller particles.')
 ]},
 {id:'catalysis',title:'Reactions, surfaces and catalysts',level:2,cards:[
  {h:'Will it react?',eq:r`\Delta G = \Delta H - T\,\Delta S`,defs:[[r`\Delta G`,'change in free energy; negative means the reaction can proceed'],[r`\Delta H`,'heat released or absorbed'],[r`\Delta S`,'change in disorder']],t:'A reaction is favorable if it releases heat, increases disorder, or both. Temperature sets the exchange rate between the two.'},
  {h:'How fast?',eq:r`k = A\,e^{-E_a/RT}`,defs:[[r`k`,'rate constant'],[r`E_a`,'activation energy: the hill between reactants and products']],t:'Favorable is not the same as fast. Molecules need enough energy to get over a barrier first. Only the hot tail of the population has it, which is why reaction rates climb so steeply with temperature. This is the Arrhenius equation.'},
  {h:'What a catalyst does',t:'A catalyst offers a different path with a lower barrier and comes out unchanged. It does not alter where the reaction ends up. It only gets there sooner. Usually a molecule sticks to the catalyst’s surface, a bond weakens, it reacts, and the product leaves.'},
  {h:'Why catalysts are nano',t:'Only surface atoms do the work. Platinum is expensive, so a car’s catalytic converter spreads it as particles a few nanometers across over a ceramic support, putting nearly every atom on a surface.'},
  {h:'Pores as reactors',t:'**Zeolites** are crystals riddled with channels less than a nanometer wide. Only molecules of the right size and shape fit in or out, so the crystal chooses which reactions happen. Much of the world’s gasoline is made inside them.'}
 ],qs:[
  M('A catalyst speeds a reaction by…',['adding heat','lowering the activation energy','changing the products','raising the pressure'],1,'It offers an easier path and is not consumed.'),
  M('A reaction with a negative free-energy change is…',['fast','favorable, though not necessarily fast','impossible','explosive'],1,'Thermodynamics says whether. Kinetics says how quickly.'),
  M('Catalysts are made as nanoparticles to…',['look better','put as many atoms as possible on the surface','make them heavier','cool them'],1,'Interior atoms cannot take part.'),
  M('Reaction rates rise steeply with temperature because…',['molecules get bigger','many more molecules have enough energy to cross the barrier','catalysts form','pressure drops'],1,'The fraction above the barrier grows exponentially.')
 ]},
 {id:'making',title:'Making nanomaterials',level:2,cards:[
  {h:'Two directions',t:'**Top-down**: start big and carve. **Bottom-up**: start with atoms or molecules and let them assemble. Chips are made the first way. Nature works the second way.'},
  {h:'Lithography',t:'Coat a wafer with a light-sensitive film, project a pattern onto it, wash away the exposed part, and etch what is uncovered. Repeat dozens of times. Feature size is limited by wavelength, so the industry moved to extreme ultraviolet light at 13.5 nm.'},
  {h:'Growing from vapor',t:'In **chemical vapor deposition** a gas decomposes on a hot surface and leaves solid behind, atom by atom. It is how graphene is grown on copper foil, how nanotubes grow from metal catalyst particles, and how the thin films in every chip are laid down.'},
  {h:'Growing from solution',t:'Dissolve a metal salt, add a reducing agent, and metal atoms come out of solution and clump into particles. Molecules added to the mix coat the particles and stop them at the size you want. Quantum dots and gold nanoparticles are made this way.'},
  {h:'Self-assembly',t:'Design molecules so that their lowest-energy arrangement is the structure you want, then let thermal motion find it. Soap molecules form spheres. Lipids form cell membranes. DNA strands can be programmed to fold into almost any shape.'},
  {h:'Nanomedicine',t:'A fat droplet about 100 nm across can wrap a fragile drug and carry it into cells. That is how mRNA vaccines are delivered. Particles of the right size also tend to collect in tumors, whose blood vessels are leaky.'}
 ],qs:[
  M('Photolithography is an example of…',['bottom-up assembly','top-down fabrication','self-assembly','catalysis'],1,'You start with a wafer and remove material in a pattern.'),
  M('In chemical vapor deposition, the solid forms from…',['a melt','a gas reacting on a hot surface','a powder','a magnet'],1,'Atoms arrive from the vapor and stay.'),
  M('Self-assembly works because the desired structure is…',['forced by lasers','the lowest-energy arrangement of the parts','carved by etching','held by magnets'],1,'Thermal motion lets the pieces find it.'),
  M('mRNA vaccines are delivered inside…',['gold shells','lipid nanoparticles','carbon nanotubes','zeolites'],1,'The lipid shell protects the mRNA and helps it enter cells.')
 ]}
]}
]});
})();
