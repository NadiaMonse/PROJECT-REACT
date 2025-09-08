import CartWidget from "./CartWidget";


export default function NavBar(){
    return(
        <nav style={styles.nav}>
            <h1 style={styles.logo}> Mi Tienda</h1>
            <ul style={styles.menu}>
                <li>Inicio</li>
                <li>Productos</li>
                <li>Contacto</li>
            </ul>
            <CartWidget7/>
    </nav>
    );
};

const styles={
    nav:{
        display:"flex",
        justifyContent: "space-between",
        alignItems:"center",
        padding:"10px 20px",
        backgroundColor:"#4a90e2",
        color:"white"
    },
    logo:{margin:0},
    menu:{display:"flex",listStyle:"none",gap:"15px"}
};