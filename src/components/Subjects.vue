<script>
    export default{
        name:"Subjects",
        data(){
            return{
                showSubjects:true
            }
        }
    }
</script>

<template>
    <div v-if="showSubjects">
        <button @click="showSubjects = !showSubjects">SUBJECTS</button>
    </div>
    <div v-else class="subjects-container">
        <div class="subject">MATHS</div>
        <div class="subject">CHEM</div>
        <div class="subject">PHY</div>
    </div>
</template>

<style scoped>
</style>