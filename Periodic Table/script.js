const elements = [
    { n: 1, s: "H", name: "Hydrogen", cat: "cat-nonmetal", col: 1, row: 1 },
    { n: 2, s: "He", name: "Helium", cat: "cat-noble", col: 18, row: 1 },

    { n: 3, s: "Li", name: "Lithium", cat: "cat-alkali", col: 1, row: 2 },
    { n: 4, s: "Be", name: "Beryllium", cat: "cat-alkaline", col: 2, row: 2 },
    { n: 5, s: "B", name: "Boron", cat: "cat-metalloid", col: 13, row: 2 },
    { n: 6, s: "C", name: "Carbon", cat: "cat-nonmetal", col: 14, row: 2 },
    { n: 7, s: "N", name: "Nitrogen", cat: "cat-nonmetal", col: 15, row: 2 },
    { n: 8, s: "O", name: "Oxygen", cat: "cat-nonmetal", col: 16, row: 2 },
    { n: 9, s: "F", name: "Fluorine", cat: "cat-halogen", col: 17, row: 2 },
    { n: 10, s: "Ne", name: "Neon", cat: "cat-noble", col: 18, row: 2 },

    { n: 11, s: "Na", name: "Sodium", cat: "cat-alkali", col: 1, row: 3 },
    { n: 12, s: "Mg", name: "Magnesium", cat: "cat-alkaline", col: 2, row: 3 },
    { n: 13, s: "Al", name: "Aluminum", cat: "cat-post-transition", col: 13, row: 3 },
    { n: 14, s: "Si", name: "Silicon", cat: "cat-metalloid", col: 14, row: 3 },
    { n: 15, s: "P", name: "Phosphorus", cat: "cat-nonmetal", col: 15, row: 3 },
    { n: 16, s: "S", name: "Sulfur", cat: "cat-nonmetal", col: 16, row: 3 },
    { n: 17, s: "Cl", name: "Chlorine", cat: "cat-halogen", col: 17, row: 3 },
    { n: 18, s: "Ar", name: "Argon", cat: "cat-noble", col: 18, row: 3 },

    { n: 19, s: "K", name: "Potassium", cat: "cat-alkali", col: 1, row: 4 },
    { n: 20, s: "Ca", name: "Calcium", cat: "cat-alkaline", col: 2, row: 4 },
    { n: 21, s: "Sc", name: "Scandium", cat: "cat-transition", col: 3, row: 4 },
    { n: 22, s: "Ti", name: "Titanium", cat: "cat-transition", col: 4, row: 4 },
    { n: 23, s: "V", name: "Vanadium", cat: "cat-transition", col: 5, row: 4 },
    { n: 24, s: "Cr", name: "Chromium", cat: "cat-transition", col: 6, row: 4 },
    { n: 25, s: "Mn", name: "Manganese", cat: "cat-transition", col: 7, row: 4 },
    { n: 26, s: "Fe", name: "Iron", cat: "cat-transition", col: 8, row: 4 },
    { n: 27, s: "Co", name: "Cobalt", cat: "cat-transition", col: 9, row: 4 },
    { n: 28, s: "Ni", name: "Nickel", cat: "cat-transition", col: 10, row: 4 },
    { n: 29, s: "Cu", name: "Copper", cat: "cat-transition", col: 11, row: 4 },
    { n: 30, s: "Zn", name: "Zinc", cat: "cat-transition", col: 12, row: 4 },
    { n: 31, s: "Ga", name: "Gallium", cat: "cat-post-transition", col: 13, row: 4 },
    { n: 32, s: "Ge", name: "Germanium", cat: "cat-metalloid", col: 14, row: 4 },
    { n: 33, s: "As", name: "Arsenic", cat: "cat-metalloid", col: 15, row: 4 },
    { n: 34, s: "Se", name: "Selenium", cat: "cat-nonmetal", col: 16, row: 4 },
    { n: 35, s: "Br", name: "Bromine", cat: "cat-halogen", col: 17, row: 4 },
    { n: 36, s: "Kr", name: "Krypton", cat: "cat-noble", col: 18, row: 4 },

    { n: 37, s: "Rb", name: "Rubidium", cat: "cat-alkali", col: 1, row: 5 },
    { n: 38, s: "Sr", name: "Strontium", cat: "cat-alkaline", col: 2, row: 5 },
    { n: 39, s: "Y", name: "Yttrium", cat: "cat-transition", col: 3, row: 5 },
    { n: 40, s: "Zr", name: "Zirconium", cat: "cat-transition", col: 4, row: 5 },
    { n: 41, s: "Nb", name: "Niobium", cat: "cat-transition", col: 5, row: 5 },
    { n: 42, s: "Mo", name: "Molybdenum", cat: "cat-transition", col: 6, row: 5 },
    { n: 43, s: "Tc", name: "Technetium", cat: "cat-transition", col: 7, row: 5 },
    { n: 44, s: "Ru", name: "Ruthenium", cat: "cat-transition", col: 8, row: 5 },
    { n: 45, s: "Rh", name: "Rhodium", cat: "cat-transition", col: 9, row: 5 },
    { n: 46, s: "Pd", name: "Palladium", cat: "cat-transition", col: 10, row: 5 },
    { n: 47, s: "Ag", name: "Silver", cat: "cat-transition", col: 11, row: 5 },
    { n: 48, s: "Cd", name: "Cadmium", cat: "cat-transition", col: 12, row: 5 },
    { n: 49, s: "In", name: "Indium", cat: "cat-post-transition", col: 13, row: 5 },
    { n: 50, s: "Sn", name: "Tin", cat: "cat-post-transition", col: 14, row: 5 },
    { n: 51, s: "Sb", name: "Antimony", cat: "cat-metalloid", col: 15, row: 5 },
    { n: 52, s: "Te", name: "Tellurium", cat: "cat-metalloid", col: 16, row: 5 },
    { n: 53, s: "I", name: "Iodine", cat: "cat-halogen", col: 17, row: 5 },
    { n: 54, s: "Xe", name: "Xenon", cat: "cat-noble", col: 18, row: 5 },

    { n: 55, s: "Cs", name: "Cesium", cat: "cat-alkali", col: 1, row: 6 },
    { n: 56, s: "Ba", name: "Barium", cat: "cat-alkaline", col: 2, row: 6 },
    { n: 72, s: "Hf", name: "Hafnium", cat: "cat-transition", col: 4, row: 6 },
    { n: 73, s: "Ta", name: "Tantalum", cat: "cat-transition", col: 5, row: 6 },
    { n: 74, s: "W", name: "Tungsten", cat: "cat-transition", col: 6, row: 6 },
    { n: 75, s: "Re", name: "Rhenium", cat: "cat-transition", col: 7, row: 6 },
    { n: 76, s: "Os", name: "Osmium", cat: "cat-transition", col: 8, row: 6 },
    { n: 77, s: "Ir", name: "Iridium", cat: "cat-transition", col: 9, row: 6 },
    { n: 78, s: "Pt", name: "Platinum", cat: "cat-transition", col: 10, row: 6 },
    { n: 79, s: "Au", name: "Gold", cat: "cat-transition", col: 11, row: 6 },
    { n: 80, s: "Hg", name: "Mercury", cat: "cat-transition", col: 12, row: 6 },
    { n: 81, s: "Tl", name: "Thallium", cat: "cat-post-transition", col: 13, row: 6 },
    { n: 82, s: "Pb", name: "Lead", cat: "cat-post-transition", col: 14, row: 6 },
    { n: 83, s: "Bi", name: "Bismuth", cat: "cat-post-transition", col: 15, row: 6 },
    { n: 84, s: "Po", name: "Polonium", cat: "cat-post-transition", col: 16, row: 6 },
    { n: 85, s: "At", name: "Astatine", cat: "cat-metalloid", col: 17, row: 6 },
    { n: 86, s: "Rn", name: "Radon", cat: "cat-noble", col: 18, row: 6 },

    { n: 87, s: "Fr", name: "Francium", cat: "cat-alkali", col: 1, row: 7 },
    { n: 88, s: "Ra", name: "Radium", cat: "cat-alkaline", col: 2, row: 7 },
    { n: 104, s: "Rf", name: "Rutherfordium", cat: "cat-transition", col: 4, row: 7 },
    { n: 105, s: "Db", name: "Dubnium", cat: "cat-transition", col: 5, row: 7 },
    { n: 106, s: "Sg", name: "Seaborgium", cat: "cat-transition", col: 6, row: 7 },
    { n: 107, s: "Bh", name: "Bohrium", cat: "cat-transition", col: 7, row: 7 },
    { n: 108, s: "Hs", name: "Hassium", cat: "cat-transition", col: 8, row: 7 },
    { n: 109, s: "Mt", name: "Meitnerium", cat: "cat-transition", col: 9, row: 7 },
    { n: 110, s: "Ds", name: "Darmstadtium", cat: "cat-transition", col: 10, row: 7 },
    { n: 111, s: "Rg", name: "Roentgenium", cat: "cat-transition", col: 11, row: 7 },
    { n: 112, s: "Cn", name: "Copernicium", cat: "cat-transition", col: 12, row: 7 },
    { n: 113, s: "Nh", name: "Nihonium", cat: "cat-post-transition", col: 13, row: 7 },
    { n: 114, s: "Fl", name: "Flerovium", cat: "cat-post-transition", col: 14, row: 7 },
    { n: 115, s: "Mc", name: "Moscovium", cat: "cat-post-transition", col: 15, row: 7 },
    { n: 116, s: "Lv", name: "Livermorium", cat: "cat-post-transition", col: 16, row: 7 },
    { n: 117, s: "Ts", name: "Tennessine", cat: "cat-halogen", col: 17, row: 7 },
    { n: 118, s: "Og", name: "Oganesson", cat: "cat-noble", col: 18, row: 7 },

    { n: 57, s: "La", name: "Lanthanum", cat: "cat-lanthanide", col: 4, row: 9 },
    { n: 58, s: "Ce", name: "Cerium", cat: "cat-lanthanide", col: 5, row: 9 },
    { n: 59, s: "Pr", name: "Praseodymium", cat: "cat-lanthanide", col: 6, row: 9 },
    { n: 60, s: "Nd", name: "Neodymium", cat: "cat-lanthanide", col: 7, row: 9 },
    { n: 61, s: "Pm", name: "Promethium", cat: "cat-lanthanide", col: 8, row: 9 },
    { n: 62, s: "Sm", name: "Samarium", cat: "cat-lanthanide", col: 9, row: 9 },
    { n: 63, s: "Eu", name: "Europium", cat: "cat-lanthanide", col: 10, row: 9 },
    { n: 64, s: "Gd", name: "Gadolinium", cat: "cat-lanthanide", col: 11, row: 9 },
    { n: 65, s: "Tb", name: "Terbium", cat: "cat-lanthanide", col: 12, row: 9 },
    { n: 66, s: "Dy", name: "Dysprosium", cat: "cat-lanthanide", col: 13, row: 9 },
    { n: 67, s: "Ho", name: "Holmium", cat: "cat-lanthanide", col: 14, row: 9 },
    { n: 68, s: "Er", name: "Erbium", cat: "cat-lanthanide", col: 15, row: 9 },
    { n: 69, s: "Tm", name: "Thulium", cat: "cat-lanthanide", col: 16, row: 9 },
    { n: 70, s: "Yb", name: "Ytterbium", cat: "cat-lanthanide", col: 17, row: 9 },
    { n: 71, s: "Lu", name: "Lutetium", cat: "cat-lanthanide", col: 18, row: 9 },

    { n: 89, s: "Ac", name: "Actinium", cat: "cat-actinide", col: 4, row: 10 },
    { n: 90, s: "Th", name: "Thorium", cat: "cat-actinide", col: 5, row: 10 },
    { n: 91, s: "Pa", name: "Protactinium", cat: "cat-actinide", col: 6, row: 10 },
    { n: 92, s: "U", name: "Uranium", cat: "cat-actinide", col: 7, row: 10 },
    { n: 93, s: "Np", name: "Neptunium", cat: "cat-actinide", col: 8, row: 10 },
    { n: 94, s: "Pu", name: "Plutonium", cat: "cat-actinide", col: 9, row: 10 },
    { n: 95, s: "Am", name: "Americium", cat: "cat-actinide", col: 10, row: 10 },
    { n: 96, s: "Cm", name: "Curium", cat: "cat-actinide", col: 11, row: 10 },
    { n: 97, s: "Bk", name: "Berkelium", cat: "cat-actinide", col: 12, row: 10 },
    { n: 98, s: "Cf", name: "Californium", cat: "cat-actinide", col: 13, row: 10 },
    { n: 99, s: "Es", name: "Einsteinium", cat: "cat-actinide", col: 14, row: 10 },
    { n: 100, s: "Fm", name: "Fermium", cat: "cat-actinide", col: 15, row: 10 },
    { n: 101, s: "Md", name: "Mendelevium", cat: "cat-actinide", col: 16, row: 10 },
    { n: 102, s: "No", name: "Nobelium", cat: "cat-actinide", col: 17, row: 10 },
    { n: 103, s: "Lr", name: "Lawrencium", cat: "cat-actinide", col: 18, row: 10 }
];

const renderTable = () => {
    const tableBoard = document.getElementById('periodic-table-container');
    
    if (!tableBoard) return;

    // Clear the "Loading..." message from HTML
    tableBoard.innerHTML = '';

    for (const item of elements) {
        const card = document.createElement('div');
        
        // Destructure properties for cleaner code
        const { n, s, name, cat, col, row } = item;

        card.className = `element-card ${cat}`;
        card.style.gridColumn = col;
        card.style.gridRow = row;

        card.innerHTML = `
            <div class="at-num">${n}</div>
            <div class="symbol">${s}</div>
            <div class="el-name">${name}</div>
        `;
        
        tableBoard.appendChild(card);
    }
};
document.addEventListener('DOMContentLoaded', renderTable);