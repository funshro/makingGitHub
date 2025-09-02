document.addEventListener('DOMContentLoaded', () => {
    const respositoriesData = [
        {namePerson: 'funshro', nameRepository: 'HTML-CSS_FullCourse',  image: './src/rafael-photo.jpeg'},
        {namePerson: 'funshro', nameRepository: 'FormHMTL-CSS', image: './src/rafael-photo.jpeg'},
        {namePerson: 'funshro', nameRepository: 'praticandoGit', image: './src/rafael-photo.jpeg'},
        {namePerson: 'funshro', nameRepository: 'Spotify', image: './src/rafael-photo.jpeg'},
        {namePerson: 'funshro', nameRepository: 'ProjetoGit', image: './src/rafael-photo.jpeg'},
        {namePerson: 'jullync28', nameRepository: 'projeto-amigo-secreto', image: './src/rafael-photo.jpeg'},
        {namePerson: 'kevinbarbim', nameRepository: '/M9-Suplementos'  ,image: './src/rafael-photo.jpeg'}
    ];

    const allRepositories = document.querySelector('.your-repositories');

    respositoriesData.forEach( repositories => {
        const repositoriesParagraph = document.createElement('div');
        repositoriesParagraph.classList.add('box-repository');

       

        repositoriesParagraph.innerHTML = `
        <img src="${repositories.image}" alt="photo">
        <a href="#"><p>${repositories.namePerson}/${repositories.nameRepository}</p></a>
        `;

         allRepositories.appendChild(repositoriesParagraph)

        console.log('eai meu rei!')
    });
});