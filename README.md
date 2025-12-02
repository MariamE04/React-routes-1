# Noter
Hvordan routing og komponenter hænger sammen:
- Browser URL ændres → BrowserRouter opfanger
- Routes matcher URL med en Route
- Matchet Route render elementet i <Outlet /> (hvis nested)
- Dynamiske parametre (:bookId) bliver tilgængelige med useParams()
- NavLink ændrer URL uden reload → SPA

# Table
| Koncept       | Hvad det gør                  | Hvorfor vi bruger det            |
| ------------- | ----------------------------- | -------------------------------- |
| BrowserRouter | Holder styr på URL            | SPA-navigation uden reload       |
| Routes        | Matcher URL → komponent       | Dynamiske sider                  |
| Route         | Definerer en sti og element   | Routing til komponent            |
| Outlet        | Placeholder for nested routes | Genbrug layout (App)             |
| NavLink       | Link der ændrer URL           | Navigation med styling           |
| useParams     | Henter parametre fra URL      | Dynamiske ruter (f.eks. :bookId) |
| useState      | State der trigger rerender    | Dynamisk UI (books)              |
| bookFacade    | In-memory CRUD                | Simulerer backend                |
