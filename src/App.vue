<script>
import FirstPage from '@/components/FirstPage.vue';
import WelcomePage from '@/components/WelcomePage.vue';
import SubjectsTopicsPage from '@/components/SubjectsTopicsPage.vue';

export default{
    components:{
        FirstPage,
        WelcomePage,
        SubjectsTopicsPage
    },
   data(){
    return{
        firstNameInput : "",
        showForm : true,
        showWelcomeMessage : false,
        showSubjectsTopics : false
    };
   },
   methods:{
    nameSubmitted(userName){
        this.firstNameInput = userName;
        this.showForm = false;
        this.showWelcomeMessage = true;
    },
    showSubjectsButton(){
        this.showWelcomeMessage = false,
        this.showSubjectsTopics = true;
    }
   }
}
</script>

<template>
    <FirstPage 
    v-if = "showForm"
    @firstname-submitted = "nameSubmitted"
    />
    <WelcomePage
    v-if = "showWelcomeMessage"
    :name = "firstNameInput"
    @continueToSubjects = "showSubjectsButton"
    />
    <SubjectsTopicsPage
    v-if = "showSubjectsTopics"
    />
</template>

<style scoped>
</style>
