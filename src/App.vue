<script>
import FirstPage from '@/components/FirstPage.vue';
import WelcomePage from '@/components/WelcomePage.vue';
import SubjectsPage from '@/components/SubjectsPage.vue';
import Topics from '@/components/Topics.vue';

export default{
    components:{
        FirstPage,
        WelcomePage,
        SubjectsPage,
        Topics
    },
   data(){
    return{
        firstNameInput : "",
        subjectSelected : "",
        showForm : true,
        showWelcomeMessage : false,
        showSubjects : false,
        showTopics : false
    };
   },
   methods:{
    nameSubmitted(valueFromChild){
        this.firstNameInput = valueFromChild;
        this.showForm = false;
        this.showWelcomeMessage = true;
    },
    showSubjectsButton(){
        this.showWelcomeMessage = false,
        this.showSubjects = true;
    },
    showTopicsPage(subject){
        this.subjectSelected = subject
        this.showSubjects = false;
        this.showTopics = true;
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
    <SubjectsPage
    v-if = "showSubjects"
    @selectSubject = "showTopicsPage"
    />
    <Topics
    v-if = "showTopics"
    :subject = "subjectSelected"
    />
</template>

<style scoped>
</style>
