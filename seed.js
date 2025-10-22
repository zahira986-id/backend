import mongoose from 'mongoose';

// ✅ Connexion sécurisée à MongoDB Atlas
const mongoURI =
  'mongodb+srv://idomarzahira_db_user:Zahira1996@cluster0.3c7pqaj.mongodb.net/recettes_db?retryWrites=true&w=majority&appName=Cluster0';

// ✅ Schéma avec type de peau ajouté
const recetteSchema = new mongoose.Schema({
  titre: { type: String, required: true },
  description: { type: String, required: true },
  imageUrl: { type: String, required: true },
  ingredients: [String],
  etapes: [String],
  skinType: {
    type: String,
    enum: ['Dry', 'Oily', 'Normal', 'Combination'],
    required: true,
  },
});

const Recette = mongoose.model('Recette', recetteSchema);

async function seedData() {
  try {
    console.log('⏳ Connexion à MongoDB Atlas...');
    await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 10000,
    });
    console.log('✅ Connecté à MongoDB Atlas');

    const recettes = [
      {
        titre: 'Masque au miel et avocat',
        description: 'Un masque nourrissant et hydratant pour peaux sèches.',
        imageUrl:
          'https://images.unsplash.com/photo-1596755389378-c31d21fd1273?auto=format&fit=crop&q=80&w=873',
        ingredients: ['1 avocat', "1 c.à.s. de miel", "1 c.à.s. d'huile d'olive"],
        etapes: [
          "Écraser l'avocat",
          "Mélanger avec le miel et l'huile",
          'Appliquer 15 min puis rincer',
        ],
        skinType: 'Dry',
      },
      {
        titre: 'Gommage au sucre et citron',
        description: 'Gommage doux pour une peau lumineuse.',
        imageUrl:
          'https://plus.unsplash.com/premium_photo-1664551734624-af5a953dc3cd?auto=format&fit=crop&q=80&w=388',
        ingredients: ['2 c.à.s. sucre', '1 c.à.s. jus de citron', '1 c.à.s. huile de coco'],
        etapes: ['Mélanger', 'Frotter doucement', "Rincer à l'eau tiède"],
        skinType: 'Oily',
      },
      {
        titre: "Masque purifiant à l'argile verte",
        description: 'Idéal pour les peaux grasses et à imperfections.',
        imageUrl:
          'https://plus.unsplash.com/premium_photo-1721203656121-3d6345a3e806?auto=format&fit=crop&q=80&w=387',
        ingredients: ["2 c.à.s. d'argile verte", "1 c.à.s. d'eau de rose"],
        etapes: [
          'Mélanger jusqu’à une pâte homogène',
          'Appliquer sur le visage 10-15 min',
          'Rincer à l’eau tiède',
        ],
        skinType: 'Oily',
      },
      {
        titre: 'Masque apaisant à l’aloe vera',
        description: 'Apaise les irritations et hydrate en profondeur.',
        imageUrl:
          'https://media.istockphoto.com/id/937791762/photo/sliced-aloe-vera-leaf-on-table.jpg?s=1024x1024&w=is&k=20&c=o7KULQSzb5AIUJxDeAOquJnDIx_CklQqwvjAkAccL3s=',
        ingredients: ['2 c.à.s. de gel d’aloe vera', '1 c.à.s. de miel'],
        etapes: ['Mélanger', 'Appliquer sur le visage', 'Rincer après 15 minutes'],
        skinType: 'Normal',
      },
      {
        titre: 'Masque anti-acné au curcuma',
        description: 'Purifie et unifie le teint des peaux à tendance acnéique.',
        imageUrl:
          'https://images.unsplash.com/photo-1606951444141-e5533feb55be?auto=format&fit=crop&q=80&w=1470',
        ingredients: ['1 c.à.s. de yaourt nature', '1 c.à.c. de curcuma', '1 c.à.c. de miel'],
        etapes: [
          'Mélanger tous les ingrédients',
          'Appliquer uniformément sur le visage',
          'Rincer après 10-15 minutes',
        ],
        skinType: 'Combination',
      },
      {
          titre: "Masque hydratant au yaourt et miel",
          description: "Hydrate et adoucit la peau sèche tout en apaisant les rougeurs.",
          imageUrl: "https://media.istockphoto.com/id/639802854/photo/greek-yogurt-with-honey.jpg?s=1024x1024&w=is&k=20&c=HBYO-I_aMds4ZKNNV3o-FTfzKimH20NRG8ZSDB0dGZI=",
          ingredients: [
            "2 c.à.s. de yaourt nature",
            "1 c.à.s. de miel",
            "1 c.à.c. d’huile d’amande douce"
          ],
          etapes: [
            "Mélanger les ingrédients",
            "Appliquer sur le visage",
            "Laisser poser 15 minutes puis rincer"
          ],
          skinType: "Dry"
        },
        {
          titre: "Masque purifiant au charbon actif",
          description: "Élimine l’excès de sébum et nettoie les pores en profondeur.",
          imageUrl: "https://media.istockphoto.com/id/1182825618/photo/close-up-of-activated-charcoal-in-a-glass-bowl-on-the-wooden-surface-along-with-some-raw.jpg?s=1024x1024&w=is&k=20&c=iekiWGTcT2Op2W9cvQgUnkUkIn1Di5dSPZxKuisaEmA=",
          ingredients: [
            "1 c.à.c. de charbon actif",
            "1 c.à.s. d’argile verte",
            "1 c.à.s. d’eau de rose"
          ],
          etapes: [
            "Mélanger jusqu’à une pâte homogène",
            "Appliquer sur le visage en évitant le contour des yeux",
            "Laisser sécher 10 minutes et rincer"
          ],
          skinType: "Oily"
        },
        {
          titre: "Masque éclat au curcuma et citron",
          description: "Donne de l’éclat et réduit les taches pigmentaires.",
          imageUrl: "https://media.istockphoto.com/id/2155380523/photo/honey-yoghurt-turmeric.jpg?s=1024x1024&w=is&k=20&c=HqEmsrTwyw3wmbRVKy6_XZMdnQD1Rp_DSVXM9-_fyEg=",
          ingredients: [
            "1 c.à.s. de yaourt",
            "1 c.à.c. de curcuma",
            "Quelques gouttes de jus de citron"
          ],
          etapes: [
            "Mélanger les ingrédients",
            "Appliquer sur le visage",
            "Laisser agir 10 minutes puis rincer à l’eau tiède"
          ],
          skinType: "Combination"
        },
        {
          titre: "Masque apaisant au concombre",
          description: "Apaise et rafraîchit la peau après une exposition au soleil.",
          imageUrl: "https://media.istockphoto.com/id/182661602/photo/green-beauty-treatment.jpg?s=1024x1024&w=is&k=20&c=he5Cc1h9rr-bb6VkFaYV_61TUyyGYLcpapzjA6_ef8g=",
          ingredients: [
            "1/2 concombre mixé",
            "1 c.à.s. de gel d’aloe vera"
          ],
          etapes: [
            "Mélanger les ingrédients",
            "Appliquer uniformément sur le visage",
            "Laisser poser 15 minutes et rincer"
          ],
          skinType: "Normal"
        },
        {
          titre: "Masque nourrissant à la banane",
          description: "Rend la peau souple et douce grâce aux vitamines de la banane.",
          imageUrl: "https://plus.unsplash.com/premium_photo-1707242994155-6ac094f93ca3?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=435",
          ingredients: [
            "1 banane mûre",
            "1 c.à.s. de miel"
          ],
          etapes: [
            "Écraser la banane",
            "Ajouter le miel et mélanger",
            "Appliquer sur le visage 15 minutes puis rincer"
          ],
          skinType: "Dry"
        },
        {
          titre: "Masque anti-brillance à la tomate",
          description: "Réduit l’excès de sébum et resserre les pores.",
          imageUrl: "https://media.istockphoto.com/id/538777974/photo/close-up-of-fresh-ripe-tomatoes-on-wood-background.jpg?s=1024x1024&w=is&k=20&c=W_kU2BxlTCd3t1XkkAYi8frjHkj9hgm6iqSZb5jREqw=",
          ingredients: [
            "1/2 tomate mixée",
            "1 c.à.c. d’argile blanche"
          ],
          etapes: [
            "Mélanger les ingrédients",
            "Appliquer sur la zone T (front, nez, menton)",
            "Laisser poser 10 minutes et rincer"
          ],
          skinType: "Oily"
        },
        {
          titre: "Masque équilibrant au thé vert",
          description: "Rafraîchit, tonifie et équilibre la peau mixte.",
          imageUrl: "https://media.istockphoto.com/id/1213640408/photo/fresh-yogurt-with-matcha-powder-the-small-white-bowl-and-make-up-brush-homemade-natural.jpg?s=1024x1024&w=is&k=20&c=RUkwaTYLkPpWobTYGQwMWPN_G8cF50lBfXMawk8iIUw=",
          ingredients: [
            "1 sachet de thé vert infusé (refroidi)",
            "1 c.à.s. de miel"
          ],
          etapes: [
            "Mélanger le thé refroidi et le miel",
            "Appliquer sur le visage à l’aide d’un coton",
            "Laisser poser 15 minutes et rincer"
          ],
          skinType: "Combination"
        },
        {
          titre: "Masque éclat à la papaye",
          description: "Élimine les cellules mortes et illumine le teint.",
          imageUrl: "https://images.unsplash.com/photo-1526318472351-c75fcf070305?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=387",
          ingredients: [
            "2 c.à.s. de purée de papaye",
            "1 c.à.c. de miel"
          ],
          etapes: [
            "Mélanger la papaye et le miel",
            "Appliquer sur le visage",
            "Rincer après 10-15 minutes"
          ],
          skinType: "Normal"
        },
        {
          titre: "Masque revitalisant au café et yaourt",
          description: "Exfolie en douceur et ravive l’éclat de la peau.",
          imageUrl: "https://plus.unsplash.com/premium_photo-1716757453101-9b08dfa933cc?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=387",
          ingredients: [
            "1 c.à.s. de marc de café",
            "1 c.à.s. de yaourt nature"
          ],
          etapes: [
            "Mélanger les ingrédients",
            "Appliquer en mouvements circulaires",
            "Laisser agir 5 minutes puis rincer"
          ],
          skinType: "Combination"
        },
        {
          titre: "Masque douceur à la rose",
          description: "Rafraîchit et adoucit les peaux normales à sèches.",
          imageUrl: "https://media.istockphoto.com/id/530947666/photo/rainy-rose.jpg?s=1024x1024&w=is&k=20&c=O-RtqI0ppWcABPUvNLOCtUkajReTZ-PaK4ovzZlUqIQ=",
          ingredients: [
            "2 c.à.s. d’eau de rose",
            "1 c.à.s. de farine de pois chiche",
            "1 c.à.c. de miel"
          ],
          etapes: [
            "Mélanger jusqu’à une pâte lisse",
            "Appliquer sur le visage",
            "Rincer après 15 minutes"
          ],
          skinType: "Normal"
        }


    ];

    // 🧹 On vide la collection avant d'insérer les nouvelles recettes
    await Recette.deleteMany();
    await Recette.insertMany(recettes);

    console.log('🍯 Recettes ajoutées avec succès !');
    mongoose.connection.close();
  } catch (err) {
    console.error('❌ Erreur lors de l’insertion :', err.message);
  }
}

seedData();
