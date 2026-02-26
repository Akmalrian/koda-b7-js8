
const user = {
    id: 123,
    title:"Movies",
    image : "latar pantai",
    genre: ["Horror","fantasy","Action"],
    cast: [{name : "mike"},{role : "Main Character"}],
    getName: function(){
        return ` Film :
        judul = ${this.title}
        Gambar = ${this.image}
        Genre = ${this.genre}`
    },
    setJudul(newName){
    this.title = newName
    },
    getMovie: function(){
    return this.cast
    },
    setImage(newImage){
    this.image = newImage
    }
}
console.log(user.getName())
console.log(user.getMovie())

console.log("Update Film : ")
user.setJudul("The Beach")
user.setImage("Background pantai menakutkan")
console.log(user.getName())
